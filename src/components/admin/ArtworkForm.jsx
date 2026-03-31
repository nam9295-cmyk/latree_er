import { useEffect, useMemo, useState } from 'react';
import { fileToDataUrl } from '../../lib/utils';

function buildFormState(initialArtwork, defaultValues = {}) {
  if (initialArtwork) {
    return {
      studentId: initialArtwork.studentId ?? '',
      title: initialArtwork.title ?? '',
      description: initialArtwork.description ?? '',
      imageUrl: initialArtwork.imageUrl ?? '',
      imageFile: null,
      isPublic: Boolean(initialArtwork.isPublic),
      isFeatured: Boolean(initialArtwork.isFeatured),
      exhibitionId: initialArtwork.exhibitionId ?? '',
    };
  }

  return {
    studentId: defaultValues.studentId ?? '',
    title: '',
    description: '',
    imageUrl: '',
    imageFile: null,
    isPublic: defaultValues.isPublic ?? true,
    isFeatured: false,
    exhibitionId: defaultValues.exhibitionId ?? '',
  };
}

function ArtworkForm({
  students,
  exhibitions,
  initialArtwork,
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = '작품 저장',
}) {
  const [form, setForm] = useState(buildFormState(initialArtwork, defaultValues));
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setForm(buildFormState(initialArtwork, defaultValues));
  }, [defaultValues, initialArtwork]);

  const selectedStudent = useMemo(
    () => students.find((student) => student.id === form.studentId),
    [form.studentId, students],
  );

  const handleChange = async (event) => {
    const { name, value, type, checked, files } = event.target;

    if (type === 'file') {
      const [file] = files ?? [];

      if (!file) {
        return;
      }

      const imageUrl = await fileToDataUrl(file);
      setForm((current) => ({ ...current, imageUrl, imageFile: file }));
      return;
    }

    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await onSubmit(form);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="admin-card p-5 md:p-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="admin-label" htmlFor="artwork-student">학생 선택</label>
              <select
                id="artwork-student"
                name="studentId"
                className="admin-input"
                value={form.studentId}
                onChange={handleChange}
                required
              >
                <option value="">학생 선택</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name} · {student.className}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="admin-label" htmlFor="artwork-title">작품 제목</label>
            <input id="artwork-title" name="title" className="admin-input" value={form.title} onChange={handleChange} required />
          </div>

          <div>
            <label className="admin-label" htmlFor="artwork-description">작품 설명</label>
            <textarea
              id="artwork-description"
              name="description"
              className="admin-textarea"
              value={form.description}
              onChange={handleChange}
              placeholder="없으면 비워두셔도 됩니다."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="admin-label" htmlFor="artwork-exhibition">전시 연결</label>
              <select
                id="artwork-exhibition"
                name="exhibitionId"
                className="admin-input"
                value={form.exhibitionId}
                onChange={handleChange}
              >
                <option value="">전시 연결 안 함</option>
                {exhibitions.map((exhibition) => (
                  <option key={exhibition.id} value={exhibition.id}>
                    {exhibition.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="admin-label" htmlFor="artwork-image">작품 사진</label>
              <input
                id="artwork-image"
                name="image"
                type="file"
                accept="image/*"
                className="admin-input file:mr-3 file:border-0 file:bg-surface-container file:px-3 file:py-2 file:text-sm"
                onChange={handleChange}
                required={!form.imageUrl}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm text-on-surface">
              <input type="checkbox" name="isPublic" checked={form.isPublic} onChange={handleChange} />
              공개 페이지에 노출
            </label>
            <label className="flex items-center gap-2 text-sm text-on-surface">
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
              대표 작품으로 표시
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="admin-button" disabled={isSubmitting}>
              {isSubmitting ? '저장 중...' : submitLabel}
            </button>
            {onCancel ? (
              <button type="button" className="admin-button-secondary" onClick={onCancel}>
                취소
              </button>
            ) : null}
          </div>
        </div>

        <div className="space-y-4">
          <div className="admin-card overflow-hidden">
            <div className="aspect-[4/5] bg-surface-container">
              {form.imageUrl ? (
                <img src={form.imageUrl} alt={form.title || 'preview'} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center px-6 text-center text-sm text-on-surface-variant">
                  업로드한 이미지가 여기에 미리보기로 표시됩니다.
                </div>
              )}
            </div>
          </div>

          <div className="admin-card p-4 text-sm text-on-surface-variant">
            <p className="font-medium text-on-surface">선택한 학생 정보</p>
            {selectedStudent ? (
              <div className="mt-3 space-y-2">
                <p>{selectedStudent.name}</p>
                <p>나이 {selectedStudent.age}세</p>
                <p>{selectedStudent.grade}</p>
                <p>{selectedStudent.className}</p>
              </div>
            ) : (
              <p className="mt-3">학생을 선택하면 나이, 학년, 반 정보가 작품에 스냅샷으로 저장됩니다.</p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

export default ArtworkForm;
