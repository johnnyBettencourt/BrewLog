import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { coffeeRepo } from "../../dal";
import { EmptyState } from "../../components/EmptyState";
import { CoffeeForm } from "./CoffeeForm";
import type { Coffee } from "../../types/domain";

export const CoffeesPage = () => {
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [form, setForm] = useState({ roaster: "", name: "", origin: "", process: "", notes: "" });

  const load = async () => {
    const nextCoffees = await coffeeRepo.list(true);
    setCoffees(nextCoffees);
  };

  useEffect(() => {
    void load();
  }, []);

  const addCoffee = async () => {
    if (!form.roaster.trim() || !form.name.trim()) return;

    await coffeeRepo.create({
      roaster: form.roaster.trim(),
      name: form.name.trim(),
      origin: form.origin || undefined,
      process: form.process || undefined,
      notes: form.notes || undefined,
    });

    setForm({ roaster: "", name: "", origin: "", process: "", notes: "" });
    await load();
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">Coffees & Bags</h1>

      <CoffeeForm {...form} onChange={(patch) => setForm((current) => ({ ...current, ...patch }))} onSubmit={addCoffee} />

      {coffees.length === 0 ? (
        <EmptyState title="No coffees yet" message="Add your first coffee to start tracking bags." />
      ) : (
        <div className="space-y-2">
          {coffees.map((coffee) => (
            <Link
              key={coffee.id}
              to={`/coffees/${coffee.id}`}
              className="block rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[var(--ink)]">{coffee.roaster} - {coffee.name}</p>
                {coffee.archived ? <span className="rounded-full bg-[var(--line)] px-2 py-1 text-xs text-[var(--muted)]">Archived</span> : null}
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">{coffee.origin || "Unknown origin"}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
