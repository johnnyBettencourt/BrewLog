import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { brewRepo, coffeeRepo, getActiveBag, maintenanceRepo } from "../../dal";
import { bagDisplayName } from "../../lib/display";
import { maintenanceStatus } from "../../lib/time";
import type { Bag, Coffee, EspressoBrew, MaintenanceTask } from "../../types/domain";

export const DashboardPage = () => {
  const [brews, setBrews] = useState<EspressoBrew[]>([]);
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [activeBag, setActiveBag] = useState<Bag | undefined>();
  const [coffeeById, setCoffeeById] = useState<Map<string, Coffee>>(new Map());

  useEffect(() => {
    const load = async () => {
      const [recentBrews, maintenanceTasks, bag, coffees] = await Promise.all([
        brewRepo.list(),
        maintenanceRepo.list(),
        getActiveBag(),
        coffeeRepo.list(true),
      ]);
      setBrews(recentBrews);
      setTasks(maintenanceTasks);
      setActiveBag(bag);
      setCoffeeById(new Map(coffees.map((coffee) => [coffee.id, coffee])));
    };
    void load();
  }, []);

  const metrics = useMemo(() => {
    const recent = brews.slice(0, 7);
    const rated = recent.filter((brew) => brew.tasting?.overall !== undefined);
    const avg = rated.length
      ? (rated.reduce((sum, brew) => sum + (brew.tasting?.overall ?? 0), 0) / rated.length).toFixed(1)
      : "-";

    const dueNow = tasks.filter((task) => maintenanceStatus(task.nextDueAt) !== "ok").length;

    return {
      totalBrews: brews.length,
      avgRecentRating: avg,
      dueNow,
    };
  }, [brews, tasks]);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">Dashboard</h1>
        <p className="text-sm text-[var(--muted)]">Fast overview before your next shot.</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 text-center shadow-sm">
          <p className="text-xs text-[var(--muted)]">Total Brews</p>
          <p className="text-xl font-semibold text-[var(--ink)]">{metrics.totalBrews}</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 text-center shadow-sm">
          <p className="text-xs text-[var(--muted)]">Recent Avg</p>
          <p className="text-xl font-semibold text-[var(--ink)]">{metrics.avgRecentRating}</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 text-center shadow-sm">
          <p className="text-xs text-[var(--muted)]">Due Tasks</p>
          <p className="text-xl font-semibold text-[var(--ink)]">{metrics.dueNow}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <p className="text-sm font-semibold text-[var(--ink)]">Active Bag</p>
        <p className="text-sm text-[var(--muted)]">{activeBag ? bagDisplayName(activeBag, coffeeById) : "No active bag set"}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Link
          to="/brew/new"
          className="min-h-12 rounded-xl bg-[var(--brand)] px-4 py-3 text-center text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--brand-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          New Brew
        </Link>
        <Link
          to="/settings"
          className="interactive-card min-h-12 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-4 py-3 text-center text-sm font-semibold text-[var(--ink)]"
        >
          Customize Form
        </Link>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-[var(--ink)]">Recent Brews</p>
          <Link to="/brews" className="text-xs font-semibold text-[var(--brand)]">
            View all
          </Link>
        </div>
        <div className="space-y-2">
          {brews.slice(0, 5).map((brew) => (
            <Link key={brew.id} to={`/brews/${brew.id}`} className="interactive-card block rounded-xl border border-[var(--line)] bg-[var(--panel-muted)] p-2">
              <p className="text-sm font-semibold text-[var(--ink)]">{brew.drinkType || "espresso"}</p>
              <p className="text-xs text-[var(--muted)]">
                {brew.doseGrams ?? "-"}g in / {brew.yieldGrams ?? "-"}g out ({brew.ratio ? `1:${brew.ratio}` : "-"})
              </p>
            </Link>
          ))}
          {brews.length === 0 ? <p className="text-sm text-[var(--muted)]">No brews yet.</p> : null}
        </div>
      </div>
    </section>
  );
};
