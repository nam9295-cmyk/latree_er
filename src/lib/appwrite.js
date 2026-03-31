import { Account, Client, Databases, ID, Permission, Query, Role, Storage } from 'appwrite';

const {
  VITE_APPWRITE_ENDPOINT,
  VITE_APPWRITE_PROJECT_ID,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_STUDENTS_COLLECTION_ID,
  VITE_APPWRITE_ARTWORKS_COLLECTION_ID,
  VITE_APPWRITE_EXHIBITIONS_COLLECTION_ID,
  VITE_APPWRITE_SETTINGS_COLLECTION_ID,
  VITE_APPWRITE_ARTWORKS_BUCKET_ID,
} = import.meta.env;

export const appwriteConfig = {
  endpoint: VITE_APPWRITE_ENDPOINT,
  projectId: VITE_APPWRITE_PROJECT_ID,
  databaseId: VITE_APPWRITE_DATABASE_ID,
  studentsCollectionId: VITE_APPWRITE_STUDENTS_COLLECTION_ID,
  artworksCollectionId: VITE_APPWRITE_ARTWORKS_COLLECTION_ID,
  exhibitionsCollectionId: VITE_APPWRITE_EXHIBITIONS_COLLECTION_ID,
  settingsCollectionId: VITE_APPWRITE_SETTINGS_COLLECTION_ID,
  artworksBucketId: VITE_APPWRITE_ARTWORKS_BUCKET_ID,
};

export function getMissingAppwriteEnvKeys() {
  return Object.entries({
    VITE_APPWRITE_ENDPOINT,
    VITE_APPWRITE_PROJECT_ID,
    VITE_APPWRITE_DATABASE_ID,
    VITE_APPWRITE_STUDENTS_COLLECTION_ID,
    VITE_APPWRITE_ARTWORKS_COLLECTION_ID,
    VITE_APPWRITE_EXHIBITIONS_COLLECTION_ID,
    VITE_APPWRITE_SETTINGS_COLLECTION_ID,
    VITE_APPWRITE_ARTWORKS_BUCKET_ID,
  })
    .filter(([, value]) => !value)
    .map(([key]) => key);
}

export function assertAppwriteEnv() {
  const missingKeys = getMissingAppwriteEnvKeys();

  if (missingKeys.length > 0) {
    throw new Error(`Appwrite 환경변수가 없습니다: ${missingKeys.join(', ')}`);
  }
}

assertAppwriteEnv();

const client = new Client().setEndpoint(appwriteConfig.endpoint).setProject(appwriteConfig.projectId);

export const appwriteAccount = new Account(client);
export const appwriteDatabases = new Databases(client);
export const appwriteStorage = new Storage(client);

export { ID, Permission, Query, Role };

export function getStorageFileUrl(fileId) {
  if (!fileId) {
    return '';
  }

  return appwriteStorage.getFileView({
    bucketId: appwriteConfig.artworksBucketId,
    fileId,
  });
}
