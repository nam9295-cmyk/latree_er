import { appwriteConfig, appwriteDatabases, appwriteStorage, getStorageFileUrl, ID, Permission, Query, Role } from './appwrite';
import { defaultBundle, defaultSettings } from '../data/defaultContent';
import { DEFAULT_ACADEMY_ID } from './constants';

function buildOwnerPermissions(ownerUserId, { publicRead = false } = {}) {
  if (!ownerUserId) {
    throw new Error('로그인 사용자 정보를 찾을 수 없습니다.');
  }

  const readRole = publicRead ? Role.any() : Role.user(ownerUserId);
  const ownerRole = Role.user(ownerUserId);

  return [
    Permission.read(readRole),
    Permission.update(ownerRole),
    Permission.delete(ownerRole),
  ];
}

function mapStudent(document) {
  return {
    id: document.$id,
    academyId: document.academyId,
    name: document.name,
    displayName: document.displayName ?? '',
    age: document.age,
    grade: document.grade,
    className: document.className,
    memo: document.memo ?? '',
    createdAt: document.$createdAt,
    updatedAt: document.$updatedAt,
  };
}

function mapArtwork(document) {
  return {
    id: document.$id,
    academyId: document.academyId,
    studentId: document.studentId,
    studentNameSnapshot: document.studentNameSnapshot,
    displayNameSnapshot: document.displayNameSnapshot ?? '',
    title: document.title,
    description: document.description ?? '',
    fileId: document.fileId ?? '',
    imageUrl: document.fileId ? getStorageFileUrl(document.fileId) : document.imageUrl ?? '',
    imageThumbnailUrl: document.fileId ? getStorageFileUrl(document.fileId) : document.imageUrl ?? '',
    ageSnapshot: document.ageSnapshot,
    gradeSnapshot: document.gradeSnapshot ?? '',
    classNameSnapshot: document.classNameSnapshot ?? '',
    isPublic: Boolean(document.isPublic),
    isFeatured: Boolean(document.isFeatured),
    exhibitionId: document.exhibitionId ?? '',
    createdAt: document.$createdAt,
    updatedAt: document.$updatedAt,
  };
}

function mapExhibition(document) {
  return {
    id: document.$id,
    academyId: document.academyId,
    title: document.title,
    subtitle: document.subtitle ?? '',
    description: document.description ?? '',
    coverImageFileId: document.coverImageFileId ?? '',
    coverImageUrl: document.coverImageFileId
      ? getStorageFileUrl(document.coverImageFileId)
      : document.coverImageUrl ?? '',
    isPublished: Boolean(document.isPublished),
    startDate: document.startDate ?? '',
    endDate: document.endDate ?? '',
    createdAt: document.$createdAt,
    updatedAt: document.$updatedAt,
    artworkIds: [],
  };
}

function mapSettings(document) {
  return {
    ...defaultSettings,
    id: document.$id,
    academyId: document.academyId,
    academyName: document.academyName ?? defaultSettings.academyName,
    introduction: document.introduction ?? defaultSettings.introduction,
    address: document.address ?? '',
    contact: document.contact ?? '',
    instagramUrl: document.instagramUrl ?? '',
    logoFileId: document.logoFileId ?? '',
    logoImageUrl: document.logoFileId ? getStorageFileUrl(document.logoFileId) : document.logoImageUrl ?? defaultSettings.logoImageUrl,
    studentNameDisplayMode: document.studentNameDisplayMode ?? defaultSettings.studentNameDisplayMode,
    createdAt: document.$createdAt,
    updatedAt: document.$updatedAt,
  };
}

function sortByDateDesc(items, field = 'createdAt') {
  return [...items].sort((left, right) => new Date(right[field]).getTime() - new Date(left[field]).getTime());
}

async function listDocuments(collectionId, queries = []) {
  const pageSize = 100;
  const documents = [];
  let offset = 0;

  while (true) {
    const response = await appwriteDatabases.listDocuments({
      databaseId: appwriteConfig.databaseId,
      collectionId,
      queries: [...queries, Query.limit(pageSize), Query.offset(offset)],
    });

    documents.push(...response.documents);

    if (documents.length >= response.total || response.documents.length < pageSize) {
      return documents;
    }

    offset += pageSize;
  }
}

async function createDocument(collectionId, data, permissions) {
  return appwriteDatabases.createDocument({
    databaseId: appwriteConfig.databaseId,
    collectionId,
    documentId: ID.unique(),
    data,
    permissions,
  });
}

async function updateDocument(collectionId, documentId, data, permissions) {
  return appwriteDatabases.updateDocument({
    databaseId: appwriteConfig.databaseId,
    collectionId,
    documentId,
    data,
    permissions,
  });
}

async function deleteDocument(collectionId, documentId) {
  return appwriteDatabases.deleteDocument({
    databaseId: appwriteConfig.databaseId,
    collectionId,
    documentId,
  });
}

async function uploadStorageFile(file, ownerUserId, { publicRead = false } = {}) {
  const uploadedFile = await appwriteStorage.createFile({
    bucketId: appwriteConfig.artworksBucketId,
    fileId: ID.unique(),
    file,
    permissions: buildOwnerPermissions(ownerUserId, { publicRead }),
  });

  return uploadedFile;
}

async function updateStorageFilePermissions(fileId, ownerUserId, { publicRead = false } = {}) {
  if (!fileId) {
    return;
  }

  await appwriteStorage.updateFile({
    bucketId: appwriteConfig.artworksBucketId,
    fileId,
    permissions: buildOwnerPermissions(ownerUserId, { publicRead }),
  });
}

async function deleteStorageFile(fileId) {
  if (!fileId) {
    return;
  }

  await appwriteStorage.deleteFile({
    bucketId: appwriteConfig.artworksBucketId,
    fileId,
  });
}

async function getSettingsDocument(academyId = DEFAULT_ACADEMY_ID) {
  const documents = await listDocuments(appwriteConfig.settingsCollectionId, [
    Query.equal('academyId', academyId),
  ]);

  return documents[0] ?? null;
}

async function syncArtworkExhibition(exhibitionId, artworkIds, ownerUserId) {
  const linkedDocuments = await listDocuments(appwriteConfig.artworksCollectionId, [
    Query.equal('academyId', DEFAULT_ACADEMY_ID),
    Query.equal('exhibitionId', exhibitionId),
  ]);

  const nextIds = new Set(artworkIds);

  await Promise.all(
    linkedDocuments
      .filter((document) => !nextIds.has(document.$id))
      .map((document) =>
        updateDocument(
          appwriteConfig.artworksCollectionId,
          document.$id,
          { exhibitionId: '' },
          buildOwnerPermissions(ownerUserId, { publicRead: Boolean(document.isPublic) }),
        ),
      ),
  );

  await Promise.all(
    artworkIds.map((artworkId) =>
        updateDocument(
          appwriteConfig.artworksCollectionId,
          artworkId,
          { exhibitionId },
          undefined,
        ),
      ),
  );
}

function attachExhibitionArtworkIds(exhibitions, artworks) {
  return exhibitions.map((exhibition) => ({
    ...exhibition,
    artworkIds: artworks
      .filter((artwork) => artwork.exhibitionId === exhibition.id)
      .map((artwork) => artwork.id),
  }));
}

export async function fetchPublicBundle(academyId = DEFAULT_ACADEMY_ID) {
  const [settingsDocument, publicArtworkDocuments, publicExhibitionDocuments] = await Promise.all([
    getSettingsDocument(academyId),
    listDocuments(appwriteConfig.artworksCollectionId, [
      Query.equal('academyId', academyId),
      Query.equal('isPublic', true),
    ]),
    listDocuments(appwriteConfig.exhibitionsCollectionId, [
      Query.equal('academyId', academyId),
      Query.equal('isPublished', true),
    ]),
  ]);

  const artworks = sortByDateDesc(publicArtworkDocuments.map(mapArtwork));
  const exhibitions = attachExhibitionArtworkIds(
    publicExhibitionDocuments.map(mapExhibition),
    artworks,
  );
  const settings = settingsDocument ? mapSettings(settingsDocument) : defaultSettings;

  return {
    ...defaultBundle,
    settings,
    academy: {
      academyId,
      name: settings.academyName,
      address: settings.address,
      contact: settings.contact,
      instagramUrl: settings.instagramUrl,
    },
    artworks,
    exhibitions,
  };
}

export async function fetchAdminBundle(academyId = DEFAULT_ACADEMY_ID) {
  const [settingsDocument, studentDocuments, artworkDocuments, exhibitionDocuments] = await Promise.all([
    getSettingsDocument(academyId),
    listDocuments(appwriteConfig.studentsCollectionId, [Query.equal('academyId', academyId)]),
    listDocuments(appwriteConfig.artworksCollectionId, [Query.equal('academyId', academyId)]),
    listDocuments(appwriteConfig.exhibitionsCollectionId, [Query.equal('academyId', academyId)]),
  ]);

  const students = sortByDateDesc(studentDocuments.map(mapStudent));
  const artworks = sortByDateDesc(artworkDocuments.map(mapArtwork));
  const exhibitions = attachExhibitionArtworkIds(exhibitionDocuments.map(mapExhibition), artworks);
  const settings = settingsDocument ? mapSettings(settingsDocument) : defaultSettings;

  return {
    ...defaultBundle,
    settings,
    academy: {
      academyId,
      name: settings.academyName,
      address: settings.address,
      contact: settings.contact,
      instagramUrl: settings.instagramUrl,
    },
    students,
    artworks,
    exhibitions,
  };
}

export async function createStudentRecord(payload, ownerUserId, academyId = DEFAULT_ACADEMY_ID) {
  await createDocument(
    appwriteConfig.studentsCollectionId,
    {
      academyId,
      name: payload.name,
      displayName: payload.displayName ?? '',
      age: Number(payload.age),
      grade: payload.grade,
      className: payload.className,
      memo: payload.memo ?? '',
    },
    buildOwnerPermissions(ownerUserId),
  );
}

export async function updateStudentRecord(studentId, payload, ownerUserId) {
  await updateDocument(
    appwriteConfig.studentsCollectionId,
    studentId,
    {
      name: payload.name,
      displayName: payload.displayName ?? '',
      age: Number(payload.age),
      grade: payload.grade,
      className: payload.className,
      memo: payload.memo ?? '',
    },
    buildOwnerPermissions(ownerUserId),
  );
}

export async function deleteStudentRecord(studentId) {
  await deleteDocument(appwriteConfig.studentsCollectionId, studentId);
}

export async function createArtworkRecord(payload, ownerUserId, academyId = DEFAULT_ACADEMY_ID) {
  if (!payload.imageFile) {
    throw new Error('업로드할 작품 이미지를 선택해 주세요.');
  }

  const uploadedFile = await uploadStorageFile(payload.imageFile, ownerUserId, { publicRead: Boolean(payload.isPublic) });
  await createDocument(
    appwriteConfig.artworksCollectionId,
    {
      academyId,
      studentId: payload.studentId,
      title: payload.title,
      description: payload.description ?? '',
      fileId: uploadedFile.$id,
      studentNameSnapshot: payload.studentNameSnapshot,
      displayNameSnapshot: payload.displayNameSnapshot ?? '',
      ageSnapshot: Number(payload.ageSnapshot),
      gradeSnapshot: payload.gradeSnapshot ?? '',
      classNameSnapshot: payload.classNameSnapshot ?? '',
      isPublic: Boolean(payload.isPublic),
      isFeatured: Boolean(payload.isFeatured),
      exhibitionId: payload.exhibitionId ?? '',
    },
    buildOwnerPermissions(ownerUserId, { publicRead: Boolean(payload.isPublic) }),
  );
}

export async function updateArtworkRecord(artworkId, payload, currentArtwork, ownerUserId) {
  let nextFileId = currentArtwork.fileId ?? '';

  if (payload.imageFile) {
    const uploadedFile = await uploadStorageFile(payload.imageFile, ownerUserId, { publicRead: Boolean(payload.isPublic) });
    nextFileId = uploadedFile.$id;
  }

  await updateDocument(
    appwriteConfig.artworksCollectionId,
    artworkId,
    {
      studentId: payload.studentId,
      title: payload.title,
      description: payload.description ?? '',
      fileId: nextFileId,
      studentNameSnapshot: payload.studentNameSnapshot,
      displayNameSnapshot: payload.displayNameSnapshot ?? '',
      ageSnapshot: Number(payload.ageSnapshot),
      gradeSnapshot: payload.gradeSnapshot ?? '',
      classNameSnapshot: payload.classNameSnapshot ?? '',
      isPublic: Boolean(payload.isPublic),
      isFeatured: Boolean(payload.isFeatured),
      exhibitionId: payload.exhibitionId ?? '',
    },
    buildOwnerPermissions(ownerUserId, { publicRead: Boolean(payload.isPublic) }),
  );

  await updateStorageFilePermissions(nextFileId, ownerUserId, { publicRead: Boolean(payload.isPublic) });

  if (payload.imageFile && currentArtwork.fileId && currentArtwork.fileId !== nextFileId) {
    await deleteStorageFile(currentArtwork.fileId);
  }
}

export async function deleteArtworkRecord(artworkId, fileId) {
  await deleteDocument(appwriteConfig.artworksCollectionId, artworkId);
  await deleteStorageFile(fileId);
}

export async function toggleArtworkVisibilityRecord(artwork, ownerUserId) {
  const nextIsPublic = !artwork.isPublic;

  await updateDocument(
    appwriteConfig.artworksCollectionId,
    artwork.id,
    {
      isPublic: nextIsPublic,
    },
    buildOwnerPermissions(ownerUserId, { publicRead: nextIsPublic }),
  );

  await updateStorageFilePermissions(artwork.fileId, ownerUserId, { publicRead: nextIsPublic });
}

export async function createExhibitionRecord(payload, ownerUserId, academyId = DEFAULT_ACADEMY_ID) {
  let coverImageFileId = '';

  if (payload.coverImageFile) {
    const uploadedFile = await uploadStorageFile(payload.coverImageFile, ownerUserId, { publicRead: Boolean(payload.isPublished) });
    coverImageFileId = uploadedFile.$id;
  }

  const document = await createDocument(
    appwriteConfig.exhibitionsCollectionId,
    {
      academyId,
      title: payload.title,
      subtitle: payload.subtitle ?? '',
      description: payload.description ?? '',
      coverImageFileId,
      isPublished: Boolean(payload.isPublished),
      startDate: payload.startDate ?? '',
      endDate: payload.endDate ?? '',
    },
    buildOwnerPermissions(ownerUserId, { publicRead: Boolean(payload.isPublished) }),
  );

  await syncArtworkExhibition(document.$id, payload.artworkIds ?? [], ownerUserId);
}

export async function updateExhibitionRecord(exhibitionId, payload, currentExhibition, ownerUserId) {
  let coverImageFileId = currentExhibition.coverImageFileId ?? '';

  if (payload.coverImageFile) {
    const uploadedFile = await uploadStorageFile(payload.coverImageFile, ownerUserId, { publicRead: Boolean(payload.isPublished) });
    coverImageFileId = uploadedFile.$id;
  }

  await updateDocument(
    appwriteConfig.exhibitionsCollectionId,
    exhibitionId,
    {
      title: payload.title,
      subtitle: payload.subtitle ?? '',
      description: payload.description ?? '',
      coverImageFileId,
      isPublished: Boolean(payload.isPublished),
      startDate: payload.startDate ?? '',
      endDate: payload.endDate ?? '',
    },
    buildOwnerPermissions(ownerUserId, { publicRead: Boolean(payload.isPublished) }),
  );

  await updateStorageFilePermissions(coverImageFileId, ownerUserId, { publicRead: Boolean(payload.isPublished) });
  await syncArtworkExhibition(exhibitionId, payload.artworkIds ?? [], ownerUserId);

  if (payload.coverImageFile && currentExhibition.coverImageFileId && currentExhibition.coverImageFileId !== coverImageFileId) {
    await deleteStorageFile(currentExhibition.coverImageFileId);
  }
}

export async function deleteExhibitionRecord(exhibition) {
  const linkedArtworkDocuments = await listDocuments(appwriteConfig.artworksCollectionId, [
    Query.equal('academyId', DEFAULT_ACADEMY_ID),
    Query.equal('exhibitionId', exhibition.id),
  ]);

  await Promise.all(
    linkedArtworkDocuments.map((document) =>
      updateDocument(appwriteConfig.artworksCollectionId, document.$id, { exhibitionId: '' }, undefined),
    ),
  );

  await deleteDocument(appwriteConfig.exhibitionsCollectionId, exhibition.id);
  await deleteStorageFile(exhibition.coverImageFileId);
}

export async function saveSettingsRecord(payload, currentSettings, ownerUserId, academyId = DEFAULT_ACADEMY_ID) {
  let logoFileId = currentSettings.logoFileId ?? '';

  if (payload.logoImageFile) {
    const uploadedFile = await uploadStorageFile(payload.logoImageFile, ownerUserId, { publicRead: true });
    logoFileId = uploadedFile.$id;
  }

  const data = {
    academyId,
    academyName: payload.academyName,
    introduction: payload.introduction,
    address: payload.address ?? '',
    contact: payload.contact ?? '',
    instagramUrl: payload.instagramUrl ?? '',
    logoFileId,
    studentNameDisplayMode: payload.studentNameDisplayMode,
  };

  if (currentSettings.id) {
    await updateDocument(
      appwriteConfig.settingsCollectionId,
      currentSettings.id,
      data,
      buildOwnerPermissions(ownerUserId, { publicRead: true }),
    );
  } else {
    await createDocument(
      appwriteConfig.settingsCollectionId,
      data,
      buildOwnerPermissions(ownerUserId, { publicRead: true }),
    );
  }

  await updateStorageFilePermissions(logoFileId, ownerUserId, { publicRead: true });

  if (payload.logoImageFile && currentSettings.logoFileId && currentSettings.logoFileId !== logoFileId) {
    await deleteStorageFile(currentSettings.logoFileId);
  }
}
