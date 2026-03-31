import { Link, useParams } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useAcademy } from '../../context/AcademyContext';
import { formatDate, getPublicStudentMeta } from '../../lib/utils';

function ArtworkDetailPage() {
  const { artworkId } = useParams();
  const { bundle, publicArtworks, error } = useAcademy();
  const artworkIndex = publicArtworks.findIndex((item) => item.id === artworkId);
  const artwork = artworkIndex >= 0 ? publicArtworks[artworkIndex] : null;
  const previousArtwork = artworkIndex > 0 ? publicArtworks[artworkIndex - 1] : null;
  const nextArtwork = artworkIndex >= 0 && artworkIndex < publicArtworks.length - 1 ? publicArtworks[artworkIndex + 1] : null;

  if (!artwork) {
    return (
      <div className="min-h-screen bg-background">
        <Header academyName={bundle.settings.academyName} />
        <main className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-sm uppercase tracking-[0.24em] text-secondary">Artwork</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-on-surface">작품을 찾지 못했습니다.</h1>
          <Link
            to="/"
            className="mt-8 inline-flex border border-primary px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-primary"
          >
            전시 메인으로 돌아가기
          </Link>
        </main>
        <Footer settings={bundle.settings} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header academyName={bundle.settings.academyName} />
      <main className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        {error ? (
          <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}
        <div className="mb-8">
          <Link to="/" className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
            Back To Exhibition
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(320px,420px)] md:gap-14">
          <div className="overflow-hidden bg-white">
            <img src={artwork.imageUrl} alt={artwork.title} className="w-full object-cover" />
          </div>

          <aside className="flex flex-col justify-between border-t border-outline-variant pt-8 md:border-t-0 md:pt-0">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-secondary">
                {formatDate(artwork.createdAt)}
              </p>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-on-surface md:text-4xl">
                {artwork.title}
              </h1>
              <p className="mt-4 text-sm leading-7 text-on-surface-variant">
                {getPublicStudentMeta(artwork, bundle.settings)}
              </p>
              <div className="mt-8 space-y-4 border-t border-outline-variant pt-6 text-sm leading-7 text-on-surface-variant">
                <p>학년: {artwork.gradeSnapshot || '미입력'}</p>
                <p>반: {artwork.classNameSnapshot || '미입력'}</p>
                {artwork.description ? <p>{artwork.description}</p> : null}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {previousArtwork ? (
                <Link
                  to={`/artworks/${previousArtwork.id}`}
                  className="border border-outline-variant px-4 py-4 text-sm text-on-surface transition-colors hover:border-primary hover:text-primary"
                >
                  이전 작품
                  <span className="mt-2 block font-medium">{previousArtwork.title}</span>
                </Link>
              ) : (
                <div className="border border-outline-variant/60 px-4 py-4 text-sm text-on-surface-variant">
                  첫 작품입니다.
                </div>
              )}

              {nextArtwork ? (
                <Link
                  to={`/artworks/${nextArtwork.id}`}
                  className="border border-outline-variant px-4 py-4 text-sm text-on-surface transition-colors hover:border-primary hover:text-primary"
                >
                  다음 작품
                  <span className="mt-2 block font-medium">{nextArtwork.title}</span>
                </Link>
              ) : (
                <div className="border border-outline-variant/60 px-4 py-4 text-sm text-on-surface-variant">
                  마지막 작품입니다.
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>
      <Footer settings={bundle.settings} />
    </div>
  );
}

export default ArtworkDetailPage;
