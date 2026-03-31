import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultBundle } from '../data/defaultContent';
import { useAuth } from './AuthContext';
import { DEFAULT_ACADEMY_ID } from '../lib/constants';
import {
  createArtworkRecord,
  createExhibitionRecord,
  createStudentRecord,
  deleteArtworkRecord,
  deleteExhibitionRecord,
  deleteStudentRecord,
  fetchAdminBundle,
  fetchPublicBundle,
  saveSettingsRecord,
  toggleArtworkVisibilityRecord,
  updateArtworkRecord,
  updateExhibitionRecord,
  updateStudentRecord,
} from '../lib/appwriteData';
import { getCurrentExhibition, sortByCreatedAtDesc } from '../lib/utils';

const AcademyContext = createContext(null);

function normalizeAcademyError(error) {
  if (error?.code === 401 || error?.type === 'user_unauthorized') {
    return 'Appwrite 권한 설정 때문에 데이터를 읽지 못했습니다. 컬렉션 읽기 권한과 문서 보안을 확인해 주세요.';
  }

  if (error?.message) {
    return error.message;
  }

  return '데이터를 불러오는 중 문제가 발생했습니다.';
}

export function AcademyProvider({ children }) {
  const { isAuthenticated, isLoading: isAuthLoading, user } = useAuth();
  const [bundle, setBundle] = useState(defaultBundle);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBundle = useCallback(async () => {
    if (isAuthLoading) {
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const nextBundle = isAuthenticated
        ? await fetchAdminBundle(DEFAULT_ACADEMY_ID)
        : await fetchPublicBundle(DEFAULT_ACADEMY_ID);

      setBundle(nextBundle);
    } catch (loadError) {
      setBundle(defaultBundle);
      setError(normalizeAcademyError(loadError));
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, isAuthLoading]);

  useEffect(() => {
    loadBundle();
  }, [loadBundle]);

  const runMutation = useCallback(
    async (callback) => {
      await callback();
      await loadBundle();
    },
    [loadBundle],
  );

  const value = useMemo(() => {
    const publicArtworks = sortByCreatedAtDesc(bundle.artworks.filter((item) => item.isPublic));
    const publishedExhibitions = [...bundle.exhibitions]
      .filter((item) => item.isPublished)
      .sort((left, right) => new Date(right.startDate).getTime() - new Date(left.startDate).getTime());
    const currentExhibition = getCurrentExhibition(bundle.exhibitions);

    return {
      bundle,
      isLoading: isLoading || isAuthLoading,
      error,
      refresh: loadBundle,
      publicArtworks,
      publishedExhibitions,
      currentExhibition,
      students: sortByCreatedAtDesc(bundle.students),
      artworks: sortByCreatedAtDesc(bundle.artworks),
      exhibitions: [...bundle.exhibitions].sort(
        (left, right) => new Date(right.startDate).getTime() - new Date(left.startDate).getTime(),
      ),
      createStudent: async (payload) =>
        runMutation(() => createStudentRecord(payload, user?.$id, bundle.academyId)),
      updateStudent: async (studentId, payload) =>
        runMutation(() => updateStudentRecord(studentId, payload, user?.$id)),
      deleteStudent: async (studentId) => {
        const linkedArtwork = bundle.artworks.find((artwork) => artwork.studentId === studentId);

        if (linkedArtwork) {
          throw new Error('이 학생과 연결된 작품이 있어 삭제할 수 없습니다.');
        }

        await runMutation(() => deleteStudentRecord(studentId));
      },
      createArtwork: async (payload) => {
        const student = bundle.students.find((item) => item.id === payload.studentId);

        if (!student) {
          throw new Error('학생 정보를 찾을 수 없습니다.');
        }

        await runMutation(() =>
          createArtworkRecord(
            {
              ...payload,
              studentNameSnapshot: student.name,
              displayNameSnapshot: student.displayName ?? '',
              ageSnapshot: student.age,
              gradeSnapshot: student.grade,
              classNameSnapshot: student.className,
            },
            user?.$id,
            bundle.academyId,
          ),
        );
      },
      updateArtwork: async (artworkId, payload) => {
        const student = bundle.students.find((item) => item.id === payload.studentId);
        const currentArtwork = bundle.artworks.find((item) => item.id === artworkId);

        if (!student || !currentArtwork) {
          throw new Error('작품 또는 학생 정보를 찾을 수 없습니다.');
        }

        await runMutation(() =>
          updateArtworkRecord(
            artworkId,
            {
              ...payload,
              studentNameSnapshot: student.name,
              displayNameSnapshot: student.displayName ?? '',
              ageSnapshot: student.age,
              gradeSnapshot: student.grade,
              classNameSnapshot: student.className,
            },
            currentArtwork,
            user?.$id,
          ),
        );
      },
      deleteArtwork: async (artworkId) => {
        const artwork = bundle.artworks.find((item) => item.id === artworkId);

        if (!artwork) {
          throw new Error('삭제할 작품을 찾지 못했습니다.');
        }

        await runMutation(() => deleteArtworkRecord(artwork.id, artwork.fileId));
      },
      toggleArtworkVisibility: async (artworkId) => {
        const artwork = bundle.artworks.find((item) => item.id === artworkId);

        if (!artwork) {
          throw new Error('작품을 찾지 못했습니다.');
        }

        await runMutation(() => toggleArtworkVisibilityRecord(artwork, user?.$id));
      },
      createExhibition: async (payload) =>
        runMutation(() => createExhibitionRecord(payload, user?.$id, bundle.academyId)),
      updateExhibition: async (exhibitionId, payload) => {
        const currentItem = bundle.exhibitions.find((item) => item.id === exhibitionId);

        if (!currentItem) {
          throw new Error('수정할 전시를 찾지 못했습니다.');
        }

        await runMutation(() => updateExhibitionRecord(exhibitionId, payload, currentItem, user?.$id));
      },
      deleteExhibition: async (exhibitionId) => {
        const exhibition = bundle.exhibitions.find((item) => item.id === exhibitionId);

        if (!exhibition) {
          throw new Error('삭제할 전시를 찾지 못했습니다.');
        }

        await runMutation(() => deleteExhibitionRecord(exhibition));
      },
      updateSettings: async (payload) =>
        runMutation(() => saveSettingsRecord(payload, bundle.settings, user?.$id, bundle.academyId)),
    };
  }, [bundle, error, isAuthLoading, isLoading, loadBundle, runMutation, user]);

  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
}

export function useAcademy() {
  const context = useContext(AcademyContext);

  if (!context) {
    throw new Error('useAcademy must be used within AcademyProvider.');
  }

  return context;
}
