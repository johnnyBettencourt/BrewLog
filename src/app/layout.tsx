import { Link, Outlet, useLocation } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Home" },
  { to: "/brew/new", label: "New" },
  { to: "/brews", label: "Brews" },
  { to: "/settings", label: "Settings" },
];

export const AppLayout = () => {
  const location = useLocation();
  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)),
  );

  return (
    <div className="mx-auto min-h-dvh w-full max-w-2xl pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <header className="sticky top-0 z-10 px-4 py-3 backdrop-blur">
        <div className="rounded-2xl border border-[var(--line)] bg-[rgba(22,18,16,0.92)] px-4 py-3 shadow-sm">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[var(--ink)]">BrewLog</h1>
              <p className="text-xs font-medium text-[var(--muted)]">Local-first espresso logging</p>
            </div>
            <span className="rounded-full border border-[var(--line)] bg-[var(--panel-muted)] px-2 py-1 text-[10px] font-semibold tracking-widest text-[var(--muted)]">
              ESPRESSO
            </span>
          </div>
        </div>
      </header>

      <main className="animate-page-in space-y-4 px-4 py-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--line)] bg-[rgba(24,20,18,0.96)] p-1 shadow-lg backdrop-blur">
          <div className="relative grid grid-cols-4">
            <div
              className="pointer-events-none absolute bottom-0 top-0 z-0 w-1/4 rounded-xl bg-[var(--brand)] transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />
          {navItems.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative z-10 m-0.5 flex min-h-12 items-center justify-center rounded-xl text-xs font-semibold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                  active ? "text-white" : "text-[var(--muted)] hover:bg-[var(--panel-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          </div>
        </div>
      </nav>
    </div>
  );
};
