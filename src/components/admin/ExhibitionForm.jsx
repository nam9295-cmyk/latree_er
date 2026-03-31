import { useEffect, useState } from 'react';
import { fileToDataUrl, toDateInputValue } from '../../lib/utils';

function buildFormState(exhibition) {
  return {
    title: exhibition?.title ?? '',
    subtitle: exhibition?.subtitle ?? '',
    description: exhibition?.description ?? '',
    coverImageUrl: exhibition?.coverImageUrl ?? '',
    coverImageFile: null,
    isPublished: exhibition?.isPublished ?? true,
    startDate: exhibition?.startDate ?? toDateInputValue(new Date()),
    endDate: exhibition?.endDate ?? '',
    artworkIds: exhibition?.artworkIds ?? [],
  };
}

function ExhibitionForm({ exhibition, artworks, onSubmit, onCancel, submitLabel = '전시 저장' }) {
  const [form, setForm] = useState(buildFormState(exhibition));

  useEffect(() => {
    setForm(buildFormState(exhibition));
  }, [exhibition]);

  const handleChange = async (event) => {
    const { name, value, type, checked, files } = event.target;

    if (type === 'file') {
      const [file] = files ?? [];

      if (!file) {
        return;
      }

      const imageUrl = await fileToDataUrl(file);
      setForm((current) => ({ ...current, coverImageUrl: imageUrl, coverImageFile: file }));
      return;
    }

    if (type === 'checkbox' && name === 'artworkIds') {
      setForm((current) => ({
        ...current,
        artworkIds: checked
          ? Array.from(new Set([...current.artworkIds, value]))
          : current.artworkIds.filter((id) => id !== value),
      }));
      return;
    }

    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
  };

  return (
    <form className="admin-card p-5 md:p-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <div>
            <label className="admin-label" htmlFor="exhibition-title">전시 제목</label>
            <input id="exhibition-title" name="title" className="admin-input" value={form.title} onChange={handleChange} required />
          </div>
          <div>
            <label className="admin-label" htmlFor="exhibition-subtitle">서브 타이틀</label>
            <input id="exhibition-subtitle" name="subtitle" className="admin-input" value={form.subtitle} onChange={handleChange} />
          </div>
          <div>
            <label className="admin-label" htmlFor="exhibition-description">설명</label>
            <textarea id="exhibition-description" name="description" className="admin-textarea" value={form.description} onChange={handleChange} required />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="admin-label" htmlFor="exhibition-startDate">시작일</label>
              <input id="exhibition-startDate" name="startDate" type="date" className="admin-input" value={form.startDate} onChange={handleChange} required />
            </div>
            <div>
              <label className="admin-label" htmlFor="exhibition-endDate">종료일</label>
              <input id="exhibition-endDate" name="endDate" type="date" className="admin-input" value={form.endDate} onChange={handleChange} />
            </div>
          </div>
          <div>
            <label className="admin-label" htmlFor="exhibition-coverImage">커버 이미지</label>
            <input
              id="exhibition-coverImage"
              name="coverImage"
              type="file"
              accept="image/*"
              className="admin-input file:mr-3 file:border-0 file:bg-surface-container file:px-3 file:py-2 file:text-sm"
              onChange={handleChange}
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-on-surface">
            <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} />
            공개 전시로 사용
          </label>

          <div>
            <p className="admin-label">전시에 포함할 작품</p>
            <div className="max-h-[260px] space-y-2 overflow-y-auto border border-outline-variant bg-white p-3">
              {artworks.map((artwork) => (
                <label key={artwork.id} className="flex items-start gap-3 border-b border-outline-variant/60 py-2 text-sm last:border-b-0">
                  <input
                    type="checkbox"
                    name="artworkIds"
                    value={artwork.id}
                    checked={form.artworkIds.includes(artwork.id)}
                    onChange={handleChange}
                  />
                  <span>
                    <span className="block font-medium text-on-surface">{artwork.title}</span>
                    <span className="text-on-surface-variant">{artwork.studentNameSnapshot}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="admin-button">{submitLabel}</button>
            {onCancel ? (
              <button type="button" className="admin-button-secondary" onClick={onCancel}>
                취소
              </button>
            ) : null}
          </div>
        </div>

        <div className="space-y-4">
          <div className="admin-card overflow-hidden">
            <div className="aspect-[4/3] bg-surface-container">
              {form.coverImageUrl ? (
                <img src={form.coverImageUrl} alt={form.title || '전시 커버'} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center px-6 text-center text-sm text-on-surface-variant">
                  커버 이미지를 선택하면 여기에서 확인할 수 있습니다.
                </div>
              )}
            </div>
          </div>

          <div className="admin-card p-4 text-sm text-on-surface-variant">
            <p>전시 카드와 메인 상단 영역은 공개된 전시 중 최신 전시를 기준으로 연결됩니다.</p>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ExhibitionForm;
