import { useMemo, useState } from 'react';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import ArtworkForm from '../../components/admin/ArtworkForm';
import { useAcademy } from '../../context/AcademyContext';
import { formatDate } from '../../lib/utils';

function ArtworksPage() {
  const { students, exhibitions, artworks, updateArtwork, deleteArtwork, toggleArtworkVisibility } = useAcademy();
  const [editingArtwork, setEditingArtwork] = useState(null);
  const [query, setQuery] = useState('');
  const [studentFilter, setStudentFilter] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('');
  const [message, setMessage] = useState('');

  const classes = Array.from(new Set(artworks.map((artwork) => artwork.classNameSnapshot).filter(Boolean)));

  const filteredArtworks = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return artworks.filter((artwork) => {
      const matchesKeyword = keyword
        ? [artwork.title, artwork.studentNameSnapshot, artwork.classNameSnapshot]
            .filter(Boolean)
            .some((value) => value.toLowerCase().includes(keyword))
        : true;

      const matchesStudent = studentFilter ? artwork.studentId === studentFilter : true;
      const matchesClass = classFilter ? artwork.classNameSnapshot === classFilter : true;
      const matchesVisibility =
        visibilityFilter === 'public'
          ? artwork.isPublic
          : visibilityFilter === 'private'
            ? !artwork.isPublic
            : true;

      return matchesKeyword && matchesStudent && matchesClass && matchesVisibility;
    });
  }, [artworks, classFilter, query, studentFilter, visibilityFilter]);

  const handleUpdate = async (payload) => {
    await updateArtwork(editingArtwork.id, payload);
    setEditingArtwork(null);
    setMessage('작품이 수정되었습니다.');
  };

  const handleDelete = async (artworkId) => {
    if (!window.confirm('이 작품을 삭제할까요?')) {
      return;
    }

    await deleteArtwork(artworkId);
    setMessage('작품이 삭제되었습니다.');
    if (editingArtwork?.id === artworkId) {
      setEditingArtwork(null);
    }
  };

  const handleVisibility = async (artworkId) => {
    await toggleArtworkVisibility(artworkId);
    setMessage('공개 상태가 변경되었습니다.');
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="작품 목록"
        description="썸네일 확인, 공개 여부 전환, 수정과 삭제를 한 화면에서 처리할 수 있도록 구성했습니다."
      />

      {editingArtwork ? (
        <ArtworkForm
          students={students}
          exhibitions={exhibitions}
          initialArtwork={editingArtwork}
          onSubmit={handleUpdate}
          onCancel={() => setEditingArtwork(null)}
          submitLabel="작품 수정"
        />
      ) : null}

      <div className="admin-card p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <input
            className="admin-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="제목, 학생명, 반 검색"
          />
          <select className="admin-input" value={studentFilter} onChange={(event) => setStudentFilter(event.target.value)}>
            <option value="">학생 전체</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
          <select className="admin-input" value={classFilter} onChange={(event) => setClassFilter(event.target.value)}>
            <option value="">반 전체</option>
            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
          <select className="admin-input" value={visibilityFilter} onChange={(event) => setVisibilityFilter(event.target.value)}>
            <option value="">공개 여부 전체</option>
            <option value="public">공개</option>
            <option value="private">비공개</option>
          </select>
        </div>
      </div>

      {message ? <p className="text-sm text-primary">{message}</p> : null}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {filteredArtworks.map((artwork) => (
          <article key={artwork.id} className="admin-card p-4">
            <div className="flex gap-4">
              <img src={artwork.imageUrl} alt={artwork.title} className="h-28 w-24 shrink-0 object-cover md:h-36 md:w-28" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-lg font-semibold tracking-tight text-on-surface">{artwork.title}</p>
                  <span className={`admin-chip ${artwork.isPublic ? 'text-primary' : ''}`}>
                    {artwork.isPublic ? '공개' : '비공개'}
                  </span>
                  {artwork.isFeatured ? <span className="admin-chip">대표</span> : null}
                </div>
                <div className="mt-3 space-y-1 text-sm text-on-surface-variant">
                  <p>{artwork.studentNameSnapshot} · {artwork.ageSnapshot}세</p>
                  <p>{artwork.gradeSnapshot} · {artwork.classNameSnapshot}</p>
                  <p>{formatDate(artwork.createdAt)}</p>
                  <p>
                    전시: {exhibitions.find((item) => item.id === artwork.exhibitionId)?.title || '미연결'}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" className="admin-button-secondary" onClick={() => setEditingArtwork(artwork)}>
                    수정
                  </button>
                  <button type="button" className="admin-button-secondary" onClick={() => handleVisibility(artwork.id)}>
                    공개 전환
                  </button>
                  <button type="button" className="admin-button-secondary" onClick={() => handleDelete(artwork.id)}>
                    삭제
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ArtworksPage;
