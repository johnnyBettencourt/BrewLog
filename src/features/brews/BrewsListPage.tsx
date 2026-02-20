import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { bagRepo, brewRepo, coffeeRepo } from "../../dal";
import { EmptyState } from "../../components/EmptyState";
import { FieldLabel, SelectInput, TextInput } from "../../components/ui/Field";
import { bagDisplayName } from "../../lib/display";
import { datetimeLocalValue } from "../../lib/time";
import type { Bag, Coffee, EspressoBrew } from "../../types/domain";

export const BrewsListPage = () => {
  const [brews, setBrews] = useState<EspressoBrew[]>([]);
  const [bags, setBags] = useState<Bag[]>([]);
  const [coffeeById, setCoffeeById] = useState<Map<string, Coffee>>(new Map());
  const [bagId, setBagId] = useState("");
  const [rating, setRating] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    const load = async () => {
      const [allBrews, allBags, coffees] = await Promise.all([brewRepo.list(), bagRepo.list(true), coffeeRepo.list(true)]);
      setBrews(allBrews);
      setBags(allBags);
      setCoffeeById(new Map(coffees.map((coffee) => [coffee.id, coffee])));
    };
    void load();
  }, []);

  const filtered = useMemo(() => {
    return brews.filter((brew) => {
      if (bagId && brew.bagId !== bagId) return false;
      if (rating && brew.tasting?.overall !== Number(rating)) return false;
      if (dateFrom && brew.createdAt < new Date(dateFrom).toISOString()) return false;
      if (dateTo && brew.createdAt > new Date(dateTo).toISOString()) return false;
      return true;
    });
  }, [brews, bagId, rating, dateFrom, dateTo]);

  const stats = useMemo(() => {
    const total = filtered.length;
    const rated = filtered.filter((brew) => brew.tasting?.overall);
    const averageRating = rated.length
      ? (rated.reduce((sum, brew) => sum + (brew.tasting?.overall ?? 0), 0) / rated.length).toFixed(1)
      : "-";
    const lastBrewDate = filtered[0]?.createdAt;
    return { total, averageRating, lastBrewDate };
  }, [filtered]);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">Brews</h1>

      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 text-center text-sm shadow-sm">
        <div className="rounded-xl bg-[var(--panel-muted)] p-2">
          <p className="text-[var(--muted)]">Total</p>
          <p className="font-semibold text-[var(--ink)]">{stats.total}</p>
        </div>
        <div className="rounded-xl bg-[var(--panel-muted)] p-2">
          <p className="text-[var(--muted)]">Avg Rating</p>
          <p className="font-semibold text-[var(--ink)]">{stats.averageRating}</p>
        </div>
        <div className="rounded-xl bg-[var(--panel-muted)] p-2">
          <p className="text-[var(--muted)]">Last Brew</p>
          <p className="font-semibold text-xs text-[var(--ink)]">{stats.lastBrewDate ? new Date(stats.lastBrewDate).toLocaleDateString() : "-"}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <div>
          <FieldLabel>Bag</FieldLabel>
          <SelectInput value={bagId} onChange={(event) => setBagId(event.target.value)}>
            <option value="">All</option>
            {bags.map((bag) => (
              <option key={bag.id} value={bag.id}>
                {bagDisplayName(bag, coffeeById)}
              </option>
            ))}
          </SelectInput>
        </div>
        <div>
          <FieldLabel>Rating</FieldLabel>
          <SelectInput value={rating} onChange={(event) => setRating(event.target.value)}>
            <option value="">All</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </SelectInput>
        </div>
        <div>
          <FieldLabel>From</FieldLabel>
          <TextInput type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} />
        </div>
        <div>
          <FieldLabel>To</FieldLabel>
          <TextInput type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No brews yet" message="Start logging from the New Brew page." />
      ) : (
        <div className="space-y-2">
          {filtered.map((brew) => (
            <Link
              key={brew.id}
              to={`/brews/${brew.id}`}
              className="block rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold capitalize text-[var(--ink)]">{brew.drinkType || "espresso"}</p>
                <p className="text-xs text-[var(--muted)]">{datetimeLocalValue(brew.createdAt).replace("T", " ")}</p>
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {brew.doseGrams ?? "-"}g in / {brew.yieldGrams ?? "-"}g out ({brew.ratio ? `1:${brew.ratio}` : "-"})
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
