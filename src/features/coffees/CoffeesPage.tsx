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
    const next = await coffeeRepo.list(true);
    setCoffees(next);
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
      <h1 className="text-xl font-semibold text-slate-900">Coffees & Bags</h1>

      <CoffeeForm {...form} onChange={(patch) => setForm((current) => ({ ...current, ...patch }))} onSubmit={addCoffee} />

      {coffees.length === 0 ? (
        <EmptyState title="No coffees yet" message="Add your first coffee to start tracking bags." />
      ) : (
        <div className="space-y-2">
          {coffees.map((coffee) => (
            <Link key={coffee.id} to={`/coffees/${coffee.id}`} className="block rounded-xl border border-slate-200 p-3">
              <div className="flex items-center justify-between">
                <p className="font-medium text-slate-900">{coffee.roaster} - {coffee.name}</p>
                {coffee.archived ? <span className="rounded-full bg-slate-200 px-2 py-1 text-xs text-slate-600">Archived</span> : null}
              </div>
              <p className="mt-1 text-sm text-slate-600">{coffee.origin || "Unknown origin"}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
