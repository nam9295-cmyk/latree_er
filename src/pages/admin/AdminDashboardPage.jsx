import { Link } from 'react-router-dom';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import { useAcademy } from '../../context/AcademyContext';
import { formatDate } from '../../lib/utils';

function DashboardCard({ label, value, meta }) {
  return (
    <div className="admin-card p-5">
      <p className="text-sm text-on-surface-variant">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-on-surface">{value}</p>
      {meta ? <p className="mt-3 text-sm text-on-surface-variant">{meta}</p> : null}
    </div>
  );
}

function AdminDashboardPage() {
  const { students, artworks, currentExhibition, bundle } = useAcademy();
  const publicCount = artworks.filter((artwork) => artwork.isPublic).length;
  const recentArtworks = artworks.slice(0, 5);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="운영 현황"
        description="학생 등록, 작품 업로드, 공개 상태를 한 화면에서 빠르게 확인할 수 있게 정리했습니다."
        actions={
          <Link to="/admin/upload" className="admin-button">
            작품 업로드
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <DashboardCard label="등록 학생" value={students.length} meta="작품 업로드 시 학생 선택에 바로 사용됩니다." />
        <DashboardCard label="등록 작품" value={artworks.length} meta={`공개 중 ${publicCount}점`} />
        <DashboardCard
          label="현재 메인 전시"
          value={currentExhibition?.title || '없음'}
          meta={currentExhibition ? `${formatDate(currentExhibition.startDate)} 시작` : '전시를 만들면 메인 페이지와 연결됩니다.'}
        />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,400px)]">
        <div className="admin-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold tracking-tight text-on-surface">최근 등록 작품</p>
            <Link to="/admin/artworks" className="text-sm text-primary">전체 보기</Link>
          </div>

          <div className="mt-5 space-y-3">
            {recentArtworks.map((artwork) => (
              <div key={artwork.id} className="flex items-center gap-4 border-b border-outline-variant/70 pb-3 last:border-b-0 last:pb-0">
                <img src={artwork.imageUrl} alt={artwork.title} className="h-16 w-16 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-on-surface">{artwork.title}</p>
                  <p className="mt-1 text-sm text-on-surface-variant">
                    {artwork.studentNameSnapshot} · {artwork.classNameSnapshot}
                  </p>
                </div>
                <span className={`admin-chip ${artwork.isPublic ? 'text-primary' : ''}`}>
                  {artwork.isPublic ? '공개' : '비공개'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="admin-card p-5">
            <p className="text-lg font-semibold tracking-tight text-on-surface">공개 페이지 연결</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-on-surface-variant">
              <p>학원명: {bundle.settings.academyName}</p>
              <p>학생 공개 방식: {bundle.settings.studentNameDisplayMode}</p>
              <p>인스타 링크: {bundle.settings.instagramUrl || '미입력'}</p>
            </div>
          </div>
          <div className="admin-card p-5">
            <p className="text-lg font-semibold tracking-tight text-on-surface">다음 작업</p>
            <div className="mt-4 space-y-3 text-sm text-on-surface-variant">
              <p>1. 학생을 먼저 등록합니다.</p>
              <p>2. 작품 업로드에서 학생을 선택해 이미지를 추가합니다.</p>
              <p>3. 작품 목록에서 공개 여부를 바꾸면 메인 페이지에 즉시 반영됩니다.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;
