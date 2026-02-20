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
    <div className="mx-auto min-h-dvh w-full max-w-2xl bg-white pb-20">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
        <h1 className="text-lg font-semibold text-slate-900">BrewLog</h1>
        <p className="text-xs text-slate-500">Local-first espresso logging</p>
      </header>

      <main className="space-y-4 px-4 py-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-2xl grid-cols-5">
          {navItems.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex min-h-12 items-center justify-center text-xs font-medium ${
                  active ? "text-slate-900" : "text-slate-500"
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
