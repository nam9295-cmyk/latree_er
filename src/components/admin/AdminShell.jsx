import { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ADMIN_NAV_ITEMS } from '../../lib/constants';
import { useAuth } from '../../context/AuthContext';
import { useAcademy } from '../../context/AcademyContext';

function AdminShell() {
  const location = useLocation();
  const { logout } = useAuth();
  const { bundle, error } = useAcademy();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLabel = useMemo(() => {
    const currentItem = ADMIN_NAV_ITEMS.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to),
    );

    return currentItem?.label ?? '관리자';
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-on-surface">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="hidden w-[248px] shrink-0 border-r border-outline-variant bg-background md:flex md:flex-col">
          <div className="border-b border-outline-variant px-6 py-6">
            <p className="text-lg font-semibold tracking-tight text-on-surface">{bundle.settings.academyName}</p>
            <p className="mt-2 text-sm text-on-surface-variant">운영용 관리자 페이지</p>
          </div>

          <nav className="flex-1 px-4 py-5">
            <div className="space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                      isActive ? 'bg-surface-container text-on-surface' : 'text-on-surface-variant hover:bg-surface'
                    }`
                  }
                >
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="border-t border-outline-variant p-4">
            <Link
              to="/"
              className="admin-button-secondary mb-2 w-full"
            >
              공개 페이지 보기
            </Link>
            <button type="button" onClick={handleLogout} className="admin-button-secondary w-full">
              로그아웃
            </button>
          </div>
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 border-b border-outline-variant bg-background/96 backdrop-blur-md">
            <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="border border-outline-variant p-2 md:hidden"
                  onClick={() => setIsMobileMenuOpen((value) => !value)}
                >
                  <span className="material-symbols-outlined text-[22px]">
                    {isMobileMenuOpen ? 'close' : 'menu'}
                  </span>
                </button>
                <div>
                  <p className="text-lg font-semibold tracking-tight text-on-surface">{currentLabel}</p>
                  <p className="text-sm text-on-surface-variant md:hidden">{bundle.settings.academyName}</p>
                </div>
              </div>

              <Link to="/" className="hidden text-sm text-on-surface-variant transition-colors hover:text-primary md:inline">
                공개 페이지 보기
              </Link>
            </div>

            {isMobileMenuOpen ? (
              <div className="border-t border-outline-variant bg-background md:hidden">
                <nav className="space-y-1 px-4 py-4">
                  {ADMIN_NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 text-sm ${
                          isActive ? 'bg-surface-container text-on-surface' : 'text-on-surface-variant'
                        }`
                      }
                    >
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                      {item.label}
                    </NavLink>
                  ))}
                  <button type="button" onClick={handleLogout} className="admin-button-secondary mt-3 w-full">
                    로그아웃
                  </button>
                </nav>
              </div>
            ) : null}
          </header>

          <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
            {error ? (
              <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminShell;
