function Footer({ settings }) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="about" className="border-t border-outline-variant/60 bg-background px-6 py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">Latree:er</p>
          <p className="mt-4 text-sm leading-7 text-on-surface-variant">{settings.introduction}</p>
          <div className="mt-5 space-y-2 text-sm text-on-surface-variant">
            <p>{settings.address}</p>
            <p>{settings.contact}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="border border-outline-variant px-4 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            Instagram
          </a>
          <button
            type="button"
            onClick={handleScrollTop}
            className="border border-outline-variant px-4 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
