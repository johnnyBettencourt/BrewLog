import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { bagRepo, brewRepo } from "../../dal";
import { EmptyState } from "../../components/EmptyState";
import { FieldLabel, SelectInput, TextInput } from "../../components/ui/Field";
import { datetimeLocalValue } from "../../lib/time";
import type { Bag, EspressoBrew } from "../../types/domain";

export const BrewsListPage = () => {
  const [brews, setBrews] = useState<EspressoBrew[]>([]);
  const [bags, setBags] = useState<Bag[]>([]);
  const [bagId, setBagId] = useState("");
  const [rating, setRating] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    const load = async () => {
      const [allBrews, allBags] = await Promise.all([brewRepo.list(), bagRepo.list(true)]);
      setBrews(allBrews);
      setBags(allBags);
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
      <h1 className="text-xl font-semibold text-slate-900">Brews</h1>

      <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-3 text-center text-sm">
        <div>
          <p className="text-slate-500">Total</p>
          <p className="font-semibold">{stats.total}</p>
        </div>
        <div>
          <p className="text-slate-500">Avg Rating</p>
          <p className="font-semibold">{stats.averageRating}</p>
        </div>
        <div>
          <p className="text-slate-500">Last Brew</p>
          <p className="font-semibold text-xs">{stats.lastBrewDate ? new Date(stats.lastBrewDate).toLocaleDateString() : "-"}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 p-3">
        <div>
          <FieldLabel>Bag</FieldLabel>
          <SelectInput value={bagId} onChange={(event) => setBagId(event.target.value)}>
            <option value="">All</option>
            {bags.map((bag) => (
              <option key={bag.id} value={bag.id}>
                {bag.label || bag.id}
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
            <Link key={brew.id} to={`/brews/${brew.id}`} className="block rounded-xl border border-slate-200 p-3">
              <div className="flex items-center justify-between">
                <p className="font-medium text-slate-900">{brew.drinkType || "espresso"}</p>
                <p className="text-xs text-slate-500">{datetimeLocalValue(brew.createdAt).replace("T", " ")}</p>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {brew.doseGrams ?? "-"}g in / {brew.yieldGrams ?? "-"}g out ({brew.ratio ? `1:${brew.ratio}` : "-"})
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
