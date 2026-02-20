import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { basketRepo, puckPrepToolRepo } from "../../dal";
import { SecondaryButton } from "../../components/ui/Button";
import { FieldLabel, TextArea, TextInput } from "../../components/ui/Field";
import { getBrewFormSettings, setBrewFormSettings } from "../../lib/formSettings";
import type { BasketProfile, PuckPrepTool } from "../../types/domain";
import type { BrewFieldKey } from "../../types/settings";

const optionalFields: Array<{ key: BrewFieldKey; label: string; help: string }> = [
  { key: "drinkType", label: "Drink type", help: "Keep if you log milk drinks." },
  { key: "preinfusion", label: "Preinfusion time", help: "Capture puck saturation timing." },
  { key: "shotTimeMode", label: "Shot time mode", help: "Choose include/exclude preinfusion." },
  { key: "basket", label: "Basket fields", help: "Basket profile and optional note." },
  { key: "puckPrep", label: "Puck prep tools", help: "WDT, screen, distributor toggles." },
  { key: "temp", label: "Brew temp", help: "Optional machine tracking." },
  { key: "pressure", label: "Brew pressure", help: "Optional pressure tracking." },
  { key: "tags", label: "Tags", help: "Flexible categorization." },
  { key: "notes", label: "Notes", help: "Tasting detail and context." },
];

export const SettingsPage = () => {
  const [settings, setSettings] = useState(getBrewFormSettings());
  const [baskets, setBaskets] = useState<BasketProfile[]>([]);
  const [puckPrepTools, setPuckPrepTools] = useState<PuckPrepTool[]>([]);
  const [basketForm, setBasketForm] = useState({ name: "", sizeGrams: "", notes: "" });
  const [toolForm, setToolForm] = useState({ name: "", category: "", notes: "" });

  const load = async () => {
    const [nextBaskets, nextPuckPrepTools] = await Promise.all([basketRepo.list(true), puckPrepToolRepo.list(true)]);
    setBaskets(nextBaskets);
    setPuckPrepTools(nextPuckPrepTools);
  };

  useEffect(() => {
    void load();
  }, []);

  const updateVisibility = (field: BrewFieldKey, visible: boolean) => {
    setSettings((current) => {
      const visibleFields = visible
        ? Array.from(new Set([...current.visibleFields, field]))
        : current.visibleFields.filter((key) => key !== field);
      const next = { ...current, visibleFields };
      setBrewFormSettings(next);
      return next;
    });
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

  const addTool = async () => {
    if (!toolForm.name.trim()) return;
    await puckPrepToolRepo.create({
      name: toolForm.name.trim(),
      category: toolForm.category || undefined,
      notes: toolForm.notes || undefined,
    });
    setToolForm({ name: "", category: "", notes: "" });
    await load();
  };

  const archiveTool = async (id: string) => {
    await puckPrepToolRepo.archive(id);
    await load();
  };

  const visibleCount = useMemo(() => settings.visibleFields.length, [settings.visibleFields]);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">Settings</h1>
        <p className="text-sm text-[var(--muted)]">Customize your form and shared libraries.</p>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-[var(--ink)]">Brew Form Fields</p>
          <p className="text-xs text-[var(--muted)]">{visibleCount} optional fields enabled</p>
        </div>
        <p className="mb-3 rounded-xl border border-[var(--line)] bg-[var(--panel-muted)] px-3 py-2 text-xs text-[var(--muted)]">
          Grind setting is always shown in the main form for quicker dial-in logging.
        </p>

        <div className="space-y-2">
          {optionalFields.map((field) => {
            const enabled = settings.visibleFields.includes(field.key);
            return (
              <label key={field.key} className="flex items-start justify-between gap-3 rounded-xl border border-[var(--line)] p-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">{field.label}</p>
                  <p className="text-xs text-[var(--muted)]">{field.help}</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateVisibility(field.key, !enabled)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    enabled ? "bg-[var(--brand)] text-white" : "bg-[var(--line)] text-[var(--muted)]"
                  }`}
                >
                  {enabled ? "Shown" : "Hidden"}
                </button>
              </label>
            );
          })}
        </div>
      </div>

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
            <div key={basket.id} className="rounded-xl border border-[var(--line)] bg-[var(--panel-muted)] p-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {basket.name} {basket.sizeGrams ? `(${basket.sizeGrams}g)` : ""}
                </p>
                {basket.archived ? (
                  <span className="rounded-full bg-[var(--line)] px-2 py-1 text-xs text-[var(--muted)]">Archived</span>
                ) : (
                  <SecondaryButton onClick={() => void archiveBasket(basket.id)}>Archive</SecondaryButton>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <h2 className="text-base font-semibold text-[var(--ink)]">Puck Prep Tool Library</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel>Tool Name</FieldLabel>
            <TextInput value={toolForm.name} onChange={(event) => setToolForm((prev) => ({ ...prev, name: event.target.value }))} />
          </div>
          <div>
            <FieldLabel>Category</FieldLabel>
            <TextInput
              value={toolForm.category}
              onChange={(event) => setToolForm((prev) => ({ ...prev, category: event.target.value }))}
              placeholder="distribution, tamping, puck"
            />
          </div>
        </div>
        <div>
          <FieldLabel>Notes</FieldLabel>
          <TextArea value={toolForm.notes} onChange={(event) => setToolForm((prev) => ({ ...prev, notes: event.target.value }))} />
        </div>
        <SecondaryButton className="w-full" onClick={addTool}>
          Add puck prep tool
        </SecondaryButton>

        <div className="space-y-2">
          {puckPrepTools.map((tool) => (
            <div key={tool.id} className="rounded-xl border border-[var(--line)] bg-[var(--panel-muted)] p-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {tool.name} {tool.category ? `(${tool.category})` : ""}
                </p>
                {tool.archived ? (
                  <span className="rounded-full bg-[var(--line)] px-2 py-1 text-xs text-[var(--muted)]">Archived</span>
                ) : (
                  <SecondaryButton onClick={() => void archiveTool(tool.id)}>Archive</SecondaryButton>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Link to="/coffees" className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-center text-sm font-semibold">
          Coffees
        </Link>
        <Link to="/maintenance" className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-center text-sm font-semibold">
          Maintenance
        </Link>
        <Link to="/export" className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-center text-sm font-semibold">
          Export
        </Link>
      </div>
    </section>
  );
};
