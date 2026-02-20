import { Link, Outlet, useLocation } from "react-router-dom";

const navItems = [
  { to: "/brew/new", label: "New" },
  { to: "/brews", label: "Brews" },
  { to: "/coffees", label: "Coffees" },
  { to: "/maintenance", label: "Maintain" },
  { to: "/export", label: "Export" },
];

export const AppLayout = () => {
  const location = useLocation();

  return (
    <div className="mx-auto min-h-dvh w-full max-w-2xl pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[rgba(255,253,249,0.92)] px-4 py-3 backdrop-blur">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[var(--ink)]">BrewLog</h1>
            <p className="text-xs font-medium text-[var(--muted)]">Local-first espresso logging</p>
          </div>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-semibold tracking-widest text-amber-800">
            ESPRESSO
          </span>
        </div>
      </header>

      <main className="space-y-4 px-4 py-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto grid max-w-2xl grid-cols-5 gap-1 rounded-2xl border border-[var(--line)] bg-[rgba(255,253,249,0.95)] p-1 shadow-lg backdrop-blur">
          {navItems.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex min-h-12 items-center justify-center rounded-xl text-xs font-semibold tracking-wide transition ${
                  active
                    ? "bg-[var(--brand)] text-amber-50 shadow-sm"
                    : "text-[var(--muted)] hover:bg-amber-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
