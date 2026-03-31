import { getExhibitionDateRange } from '../lib/utils';

function HeroSection({ academyName, introduction, exhibition, coverImage }) {
  return (
    <section className="overflow-hidden bg-background px-6 py-16 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row-reverse md:items-center md:gap-20">
        <div className="w-full md:w-[46%]">
          <div className="relative bg-white p-3 shadow-sm">
            <img
              src={coverImage}
              alt={exhibition?.title ?? academyName}
              className="aspect-[3/4] w-full object-cover grayscale-[6%] md:aspect-square"
            />
            <div className="absolute bottom-5 left-5 bg-background/92 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-secondary">
                {exhibition?.subtitle || 'Online Exhibition'}
              </p>
              <p className="mt-2 text-sm text-on-surface">{exhibition?.title || academyName}</p>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[54%]">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-10 bg-secondary" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-secondary">
              Current Exhibition
            </span>
          </div>
          <h1 className="text-4xl font-bold uppercase leading-[1.05] tracking-tight text-on-surface sm:text-5xl md:text-7xl">
            Little Artists
            <br />
            <span className="font-serif italic normal-case tracking-normal text-accent">Big</span>{' '}
            Imagination
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-on-surface-variant md:text-lg">
            {introduction}
          </p>

          {exhibition ? (
            <div className="mt-8 border-l border-outline-variant pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
                {getExhibitionDateRange(exhibition)}
              </p>
              <p className="mt-3 max-w-lg text-sm leading-7 text-on-surface-variant">
                {exhibition.description}
              </p>
            </div>
          ) : null}

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#current"
              className="border border-primary px-6 py-4 text-sm font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-white"
            >
              작품 보러가기
            </a>
            <a
              href="#exhibitions"
              className="border border-outline-variant px-6 py-4 text-sm font-medium uppercase tracking-[0.18em] text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              전시 둘러보기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
