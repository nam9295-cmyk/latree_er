import ArtworkCard from './ArtworkCard';

function GalleryGrid({ artworks, settings, exhibitionTitle }) {
  return (
    <section id="current" className="bg-surface px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-secondary">Curated Works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
              {exhibitionTitle || 'Current Exhibition'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-on-surface-variant">
            공개된 작품만 전시에 반영됩니다. 관리자에서 공개 여부를 바꾸면 이 화면도 바로 함께 바뀝니다.
          </p>
        </div>

        {artworks.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} settings={settings} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-outline-variant bg-background px-6 py-14 text-center text-on-surface-variant">
            아직 공개된 작품이 없습니다. 관리자 페이지에서 작품을 업로드하고 공개로 전환해 주세요.
          </div>
        )}
      </div>
    </section>
  );
}

export default GalleryGrid;
