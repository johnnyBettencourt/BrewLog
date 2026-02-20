import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { bagRepo, coffeeRepo, ReferencedBagError, setActiveBag } from "../../dal";
import { SecondaryButton } from "../../components/ui/Button";
import { bagDisplayName } from "../../lib/display";
import { BagForm } from "./BagForm";
import type { Bag, Coffee } from "../../types/domain";

export const CoffeeDetailPage = () => {
  const { coffeeId = "" } = useParams();
  const [coffee, setCoffee] = useState<Coffee | undefined>();
  const [bags, setBags] = useState<Bag[]>([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ label: "", roastDate: "", openDate: "", notes: "", active: false });
  const [editingBagId, setEditingBagId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ label: "", roastDate: "", openDate: "", notes: "", active: false });
  const coffeeLookup = coffee ? new Map([[coffee.id, coffee]]) : new Map();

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

  const startEdit = (bag: Bag) => {
    setEditingBagId(bag.id);
    setEditForm({
      label: bag.label || "",
      roastDate: bag.roastDate || "",
      openDate: bag.openDate || "",
      notes: bag.notes || "",
      active: bag.active,
    });
  };

  const saveEdit = async (id: string) => {
    await bagRepo.update(id, {
      label: editForm.label || undefined,
      roastDate: editForm.roastDate || undefined,
      openDate: editForm.openDate || undefined,
      notes: editForm.notes || undefined,
      active: editForm.active,
    });
    setEditingBagId(null);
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
    return <p className="text-sm text-[var(--muted)]">Coffee not found.</p>;
  }

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">{coffee.roaster} - {coffee.name}</h1>
        <p className="text-sm text-[var(--muted)]">{coffee.origin || ""} {coffee.process ? `(${coffee.process})` : ""}</p>
      </div>

      <BagForm {...form} onChange={(patch) => setForm((current) => ({ ...current, ...patch }))} onSubmit={addBag} />

      {error ? <p className="rounded-lg border border-red-700/60 bg-red-950/30 p-2 text-sm text-red-200">{error}</p> : null}

      <div className="space-y-2">
        {bags.map((bag) => (
          <div key={bag.id} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
            {editingBagId === bag.id ? (
              <div className="space-y-2">
                <BagForm
                  title="Edit Bag"
                  submitLabel="Save changes"
                  {...editForm}
                  onChange={(patch) => setEditForm((current) => ({ ...current, ...patch }))}
                  onSubmit={() => void saveEdit(bag.id)}
                />
                <SecondaryButton className="w-full" onClick={() => setEditingBagId(null)}>
                  Cancel
                </SecondaryButton>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-[var(--ink)]">{bagDisplayName(bag, coffeeLookup)}</p>
                  {bag.active ? <span className="rounded-full bg-emerald-900/50 px-2 py-1 text-xs text-emerald-200">Active</span> : null}
                </div>
                <p className="mt-1 text-sm text-[var(--muted)]">Roast: {bag.roastDate || "-"} | Opened: {bag.openDate || "-"}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <SecondaryButton onClick={() => startEdit(bag)}>Edit</SecondaryButton>
                  {!bag.active ? (
                    <SecondaryButton onClick={() => void setActiveBag(bag.id).then(load)}>Set active</SecondaryButton>
                  ) : null}
                  {!bag.archived ? (
                    <SecondaryButton onClick={() => void archiveBag(bag.id)}>Archive</SecondaryButton>
                  ) : (
                    <span className="rounded-lg bg-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">Archived</span>
                  )}
                  <SecondaryButton className="border-red-700 text-red-300" onClick={() => void hardDeleteBag(bag.id)}>
                    Hard delete
                  </SecondaryButton>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
