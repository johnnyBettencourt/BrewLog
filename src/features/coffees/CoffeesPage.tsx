import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { basketRepo, coffeeRepo } from "../../dal";
import { EmptyState } from "../../components/EmptyState";
import { SecondaryButton } from "../../components/ui/Button";
import { FieldLabel, TextArea, TextInput } from "../../components/ui/Field";
import { CoffeeForm } from "./CoffeeForm";
import type { BasketProfile, Coffee } from "../../types/domain";

export const CoffeesPage = () => {
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [baskets, setBaskets] = useState<BasketProfile[]>([]);
  const [form, setForm] = useState({ roaster: "", name: "", origin: "", process: "", notes: "" });
  const [basketForm, setBasketForm] = useState({ name: "", sizeGrams: "", notes: "" });

  const load = async () => {
    const [nextCoffees, nextBaskets] = await Promise.all([coffeeRepo.list(true), basketRepo.list(true)]);
    setCoffees(nextCoffees);
    setBaskets(nextBaskets);
  };

  const addBasket = async () => {
    if (!basketForm.name.trim()) return;
    await basketRepo.create({
      name: basketForm.name.trim(),
      sizeGrams: basketForm.sizeGrams ? Number(basketForm.sizeGrams) : undefined,
      notes: basketForm.notes || undefined,
    });
    setBasketForm({ name: "", sizeGrams: "", notes: "" });
    await load();
  };

  const archiveBasket = async (id: string) => {
    await basketRepo.archive(id);
    await load();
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

      <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <h2 className="text-base font-semibold text-[var(--ink)]">Basket Library</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel>Name</FieldLabel>
            <TextInput value={basketForm.name} onChange={(event) => setBasketForm((prev) => ({ ...prev, name: event.target.value }))} />
          </div>
          <div>
            <FieldLabel>Size (g)</FieldLabel>
            <TextInput
              value={basketForm.sizeGrams}
              onChange={(event) => setBasketForm((prev) => ({ ...prev, sizeGrams: event.target.value }))}
              inputMode="decimal"
            />
          </div>
        </div>
        <div>
          <FieldLabel>Notes</FieldLabel>
          <TextArea value={basketForm.notes} onChange={(event) => setBasketForm((prev) => ({ ...prev, notes: event.target.value }))} />
        </div>
        <SecondaryButton className="w-full" onClick={addBasket}>
          Add basket profile
        </SecondaryButton>

        <div className="space-y-2">
          {baskets.map((basket) => (
            <div key={basket.id} className="rounded-xl border border-[var(--line)] bg-amber-50/40 p-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {basket.name} {basket.sizeGrams ? `(${basket.sizeGrams}g)` : ""}
                </p>
                {basket.archived ? (
                  <span className="rounded-full bg-slate-200 px-2 py-1 text-xs text-slate-600">Archived</span>
                ) : (
                  <SecondaryButton onClick={() => void archiveBasket(basket.id)}>Archive</SecondaryButton>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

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
                {coffee.archived ? <span className="rounded-full bg-slate-200 px-2 py-1 text-xs text-slate-600">Archived</span> : null}
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">{coffee.origin || "Unknown origin"}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
