import { useState } from 'react';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import ExhibitionForm from '../../components/admin/ExhibitionForm';
import { useAcademy } from '../../context/AcademyContext';
import { getExhibitionDateRange } from '../../lib/utils';

function ExhibitionsPage() {
  const { exhibitions, artworks, createExhibition, updateExhibition, deleteExhibition } = useAcademy();
  const [editingExhibition, setEditingExhibition] = useState(null);
  const [message, setMessage] = useState('');

  const handleCreate = async (payload) => {
    await createExhibition(payload);
    setMessage('전시가 생성되었습니다.');
  };

  const handleUpdate = async (payload) => {
    await updateExhibition(editingExhibition.id, payload);
    setEditingExhibition(null);
    setMessage('전시가 수정되었습니다.');
  };

  const handleDelete = async (exhibitionId) => {
    if (!window.confirm('이 전시를 삭제할까요? 연결된 작품은 전시 연결만 해제됩니다.')) {
      return;
    }

    await deleteExhibition(exhibitionId);
    setMessage('전시가 삭제되었습니다.');
    if (editingExhibition?.id === exhibitionId) {
      setEditingExhibition(null);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="전시 관리"
        description="여러 작품을 묶어 하나의 전시로 운영할 수 있게 만들었습니다. 공개된 최신 전시가 메인 상단에 연결됩니다."
      />

      <ExhibitionForm
        exhibition={editingExhibition}
        artworks={artworks}
        onSubmit={editingExhibition ? handleUpdate : handleCreate}
        onCancel={editingExhibition ? () => setEditingExhibition(null) : undefined}
        submitLabel={editingExhibition ? '전시 수정' : '전시 생성'}
      />

      {message ? <p className="text-sm text-primary">{message}</p> : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {exhibitions.map((exhibition) => (
          <article key={exhibition.id} className="admin-card overflow-hidden">
            <div className="aspect-[4/3] bg-surface-container">
              {exhibition.coverImageUrl ? (
                <img src={exhibition.coverImageUrl} alt={exhibition.title} className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2">
                <p className="text-lg font-semibold tracking-tight text-on-surface">{exhibition.title}</p>
                <span className={`admin-chip ${exhibition.isPublished ? 'text-primary' : ''}`}>
                  {exhibition.isPublished ? '공개' : '비공개'}
                </span>
              </div>
              {exhibition.subtitle ? <p className="mt-2 text-sm text-on-surface-variant">{exhibition.subtitle}</p> : null}
              <p className="mt-4 text-sm leading-7 text-on-surface-variant">{exhibition.description}</p>
              <div className="mt-4 space-y-1 text-sm text-on-surface-variant">
                <p>{getExhibitionDateRange(exhibition)}</p>
                <p>포함 작품 {(exhibition.artworkIds ?? []).length}점</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" className="admin-button-secondary" onClick={() => setEditingExhibition(exhibition)}>
                  수정
                </button>
                <button type="button" className="admin-button-secondary" onClick={() => handleDelete(exhibition.id)}>
                  삭제
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExhibitionsPage;
