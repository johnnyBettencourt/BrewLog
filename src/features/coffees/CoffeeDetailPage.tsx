import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { bagRepo, coffeeRepo, ReferencedBagError, setActiveBag } from "../../dal";
import { SecondaryButton } from "../../components/ui/Button";
import { BagForm } from "./BagForm";
import type { Bag, Coffee } from "../../types/domain";

export const CoffeeDetailPage = () => {
  const { coffeeId = "" } = useParams();
  const [coffee, setCoffee] = useState<Coffee | undefined>();
  const [bags, setBags] = useState<Bag[]>([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ label: "", roastDate: "", openDate: "", notes: "", active: false });

  const load = async () => {
    const [nextCoffee, nextBags] = await Promise.all([coffeeRepo.getById(coffeeId), bagRepo.listByCoffee(coffeeId, true)]);
    setCoffee(nextCoffee);
    setBags(nextBags);
  };

  useEffect(() => {
    void load();
  }, [coffeeId]);

  const addBag = async () => {
    await bagRepo.create({
      coffeeId,
      label: form.label || undefined,
      roastDate: form.roastDate || undefined,
      openDate: form.openDate || undefined,
      notes: form.notes || undefined,
      active: form.active,
    });
    setForm({ label: "", roastDate: "", openDate: "", notes: "", active: false });
    await load();
  };

  const archiveBag = async (id: string) => {
    await bagRepo.archive(id);
    await load();
  };

  const hardDeleteBag = async (id: string) => {
    try {
      await bagRepo.removeHard(id);
      setError("");
      await load();
    } catch (nextError) {
      if (nextError instanceof ReferencedBagError) {
        setError("Bag is referenced by brew logs and cannot be hard-deleted.");
      }
    }
  };

  if (!coffee) {
    return <p className="text-sm text-slate-500">Coffee not found.</p>;
  }

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">{coffee.roaster} - {coffee.name}</h1>
        <p className="text-sm text-slate-600">{coffee.origin || ""} {coffee.process ? `(${coffee.process})` : ""}</p>
      </div>

      <BagForm {...form} onChange={(patch) => setForm((current) => ({ ...current, ...patch }))} onSubmit={addBag} />

      {error ? <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p> : null}

      <div className="space-y-2">
        {bags.map((bag) => (
          <div key={bag.id} className="rounded-xl border border-slate-200 p-3">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-900">{bag.label || bag.id}</p>
              {bag.active ? <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">Active</span> : null}
            </div>
            <p className="mt-1 text-sm text-slate-600">Roast: {bag.roastDate || "-"} | Opened: {bag.openDate || "-"}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {!bag.active ? (
                <SecondaryButton onClick={() => void setActiveBag(bag.id).then(load)}>Set active</SecondaryButton>
              ) : null}
              {!bag.archived ? (
                <SecondaryButton onClick={() => void archiveBag(bag.id)}>Archive</SecondaryButton>
              ) : (
                <span className="rounded-lg bg-slate-200 px-3 py-2 text-xs text-slate-600">Archived</span>
              )}
              <SecondaryButton className="border-red-300 text-red-700" onClick={() => void hardDeleteBag(bag.id)}>
                Hard delete
              </SecondaryButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
