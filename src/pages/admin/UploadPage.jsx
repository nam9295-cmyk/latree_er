import { useState } from 'react';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import ArtworkForm from '../../components/admin/ArtworkForm';
import { useAcademy } from '../../context/AcademyContext';

function UploadPage() {
  const { students, exhibitions, createArtwork } = useAcademy();
  const [message, setMessage] = useState('');
  const [defaultValues, setDefaultValues] = useState({
    studentId: '',
    exhibitionId: '',
    isPublic: true,
  });

  const handleSubmit = async (payload) => {
    await createArtwork(payload);
    setMessage('작품이 저장되었습니다. 같은 학생으로 이어서 업로드할 수 있습니다.');
    setDefaultValues({
      studentId: payload.studentId,
      exhibitionId: payload.exhibitionId,
      isPublic: payload.isPublic,
    });
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="작품 업로드"
        description="모바일에서도 한 번에 올리기 쉽도록 이미지 미리보기, 학생 선택, 공개 여부만 먼저 보이게 구성했습니다."
      />

      {students.length === 0 ? (
        <div className="admin-card p-6 text-sm leading-7 text-on-surface-variant">
          아직 등록된 학생이 없습니다. 먼저 학생 관리에서 학생을 추가해 주세요.
        </div>
      ) : (
        <ArtworkForm
          students={students}
          exhibitions={exhibitions}
          defaultValues={defaultValues}
          onSubmit={handleSubmit}
          submitLabel="작품 저장"
        />
      )}

      {message ? <p className="text-sm text-primary">{message}</p> : null}
    </div>
  );
}

export default UploadPage;
