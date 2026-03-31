import { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { href: '#current', label: 'Current' },
  { href: '#exhibitions', label: 'Exhibitions' },
  { href: '#about', label: 'About' },
];

function Header({ academyName }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-headline text-xl font-bold tracking-tight text-primary">
          {academyName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium uppercase tracking-[0.2em] text-on-surface-variant transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/admin"
            className="border border-primary px-4 py-2 text-[12px] font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Admin
          </Link>
        </nav>

        <button className="text-on-surface md:hidden" onClick={() => setIsMenuOpen((value) => !value)}>
          <span className="material-symbols-outlined text-[28px]">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-outline-variant bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-1 py-3 text-sm font-medium uppercase tracking-[0.18em] text-on-surface"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/admin"
              className="mt-2 border border-primary px-4 py-3 text-center text-sm font-medium uppercase tracking-[0.18em] text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              관리자 로그인
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Header;
