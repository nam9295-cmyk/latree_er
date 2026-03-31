import { getExhibitionDateRange } from '../lib/utils';

function CategoryGrid({ exhibitions, artworkCount }) {
  const exhibitionItems = exhibitions.slice(0, 3);

  return (
    <section id="exhibitions" className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-secondary">Exhibitions</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-on-surface md:text-4xl">
            지금 공개 중인 전시
          </h2>
        </div>
        <p className="hidden text-sm text-on-surface-variant md:block">
          공개 작품 {artworkCount}점
        </p>
      </div>

      {exhibitionItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {exhibitionItems.map((item) => (
            <article key={item.id} className="overflow-hidden border border-outline-variant bg-surface">
              <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                <img src={item.coverImageUrl} alt={item.title} className="h-full w-full object-cover grayscale-[12%]" />
              </div>
              <div className="space-y-4 px-5 py-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary">
                    {item.subtitle || 'ONLINE SHOW'}
                  </p>
                  <span className="text-xs text-on-surface-variant">
                    {(item.artworkIds ?? []).length}점
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-on-surface">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-on-surface-variant">{item.description}</p>
                </div>
                <p className="text-sm text-on-surface-variant">{getExhibitionDateRange(item)}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-outline-variant bg-surface px-6 py-14 text-center text-on-surface-variant">
          아직 공개된 전시가 없습니다. 관리자에서 전시를 만들고 공개로 설정해 주세요.
        </div>
      )}
    </section>
  );
}

export default CategoryGrid;
