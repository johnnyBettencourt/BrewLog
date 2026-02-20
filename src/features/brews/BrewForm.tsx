import { useMemo } from "react";
import { Button } from "../../components/ui/Button";
import { FieldLabel, SelectInput, TextArea, TextInput } from "../../components/ui/Field";
import { bagDisplayName } from "../../lib/display";
import { computeRatio } from "../../lib/numbers";
import type { Bag, BasketProfile, Coffee, PuckPrepTool } from "../../types/domain";
import type { BrewFormSettings } from "../../types/settings";

export interface BrewFormState {
  createdAt: string;
  bagId: string;
  drinkType: "espresso" | "americano" | "latte" | "cappuccino" | "other";
  doseGrams: string;
  yieldGrams: string;
  timeSeconds: string;
  preinfusionSeconds: string;
  shotTimeMode: "includes_preinfusion" | "excludes_preinfusion";
  grindSetting: string;
  basketId: string;
  basket: string;
  selectedPuckPrepToolIds: string[];
  tempC: string;
  pressureBar: string;
  overall: string;
  extractionNote: "under" | "balanced" | "over" | "unknown";
  notesText: string;
  tags: string;
}

interface BrewFormProps {
  title: string;
  bags: Bag[];
  coffeeById: Map<string, Coffee>;
  baskets: BasketProfile[];
  puckPrepTools: PuckPrepTool[];
  value: BrewFormState;
  settings: BrewFormSettings;
  errors?: string[];
  onChange: (next: BrewFormState) => void;
  onSubmit: () => void;
  submitLabel: string;
}

export const BrewForm = ({
  title,
  bags,
  coffeeById,
  baskets,
  puckPrepTools,
  value,
  settings,
  onChange,
  onSubmit,
  errors = [],
  submitLabel,
}: BrewFormProps) => {
  const ratio = useMemo(
    () => computeRatio(Number(value.doseGrams || 0), Number(value.yieldGrams || 0)),
    [value.doseGrams, value.yieldGrams],
  );

  const update = (patch: Partial<BrewFormState>) => onChange({ ...value, ...patch });
  const hasField = (field: string) => settings.visibleFields.includes(field as never);

  const toggleToolChip = (toolId: string) => {
    const selected = value.selectedPuckPrepToolIds.includes(toolId);
    const selectedPuckPrepToolIds = selected
      ? value.selectedPuckPrepToolIds.filter((id) => id !== toolId)
      : [...value.selectedPuckPrepToolIds, toolId];
    update({ selectedPuckPrepToolIds });
  };

  return (
    <section className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
      <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">{title}</h1>
      {errors.length > 0 ? (
        <div className="rounded-lg border border-red-700/60 bg-red-950/30 p-3 text-sm text-red-200">
          {errors.map((error) => (
            <div key={error}>{error}</div>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <FieldLabel>Date & time</FieldLabel>
          <TextInput type="datetime-local" value={value.createdAt} onChange={(event) => update({ createdAt: event.target.value })} />
        </div>

        <div className="col-span-2">
          <FieldLabel>Bag</FieldLabel>
          <SelectInput value={value.bagId} onChange={(event) => update({ bagId: event.target.value })}>
            <option value="">No bag</option>
            {bags.map((bag) => (
              <option key={bag.id} value={bag.id}>
                {bagDisplayName(bag, coffeeById)}
              </option>
            ))}
          </SelectInput>
        </div>

        {hasField("drinkType") ? (
          <div className="col-span-2">
            <FieldLabel>Drink type</FieldLabel>
            <SelectInput value={value.drinkType} onChange={(event) => update({ drinkType: event.target.value as BrewFormState["drinkType"] })}>
              <option value="espresso">espresso</option>
              <option value="americano">americano</option>
              <option value="latte">latte</option>
              <option value="cappuccino">cappuccino</option>
              <option value="other">other</option>
            </SelectInput>
          </div>
        ) : null}

        <div>
          <FieldLabel>Dose (g)</FieldLabel>
          <TextInput value={value.doseGrams} onChange={(event) => update({ doseGrams: event.target.value })} inputMode="decimal" />
        </div>
        <div>
          <FieldLabel>Yield (g)</FieldLabel>
          <TextInput value={value.yieldGrams} onChange={(event) => update({ yieldGrams: event.target.value })} inputMode="decimal" />
        </div>

        <div>
          <FieldLabel>Shot time (sec)</FieldLabel>
          <TextInput value={value.timeSeconds} onChange={(event) => update({ timeSeconds: event.target.value })} inputMode="numeric" />
        </div>

        {hasField("preinfusion") ? (
          <div>
            <FieldLabel>Preinfusion (sec)</FieldLabel>
            <TextInput
              value={value.preinfusionSeconds}
              onChange={(event) => update({ preinfusionSeconds: event.target.value })}
              inputMode="numeric"
            />
          </div>
        ) : null}

        <div>
          <FieldLabel>Overall (1-5)</FieldLabel>
          <TextInput value={value.overall} onChange={(event) => update({ overall: event.target.value })} inputMode="numeric" />
        </div>

        <div>
          <FieldLabel>Grind setting</FieldLabel>
          <TextInput value={value.grindSetting} onChange={(event) => update({ grindSetting: event.target.value })} />
        </div>

        <div>
          <FieldLabel>Extraction</FieldLabel>
          <SelectInput
            value={value.extractionNote}
            onChange={(event) => update({ extractionNote: event.target.value as BrewFormState["extractionNote"] })}
          >
            <option value="unknown">unknown</option>
            <option value="under">under</option>
            <option value="balanced">balanced</option>
            <option value="over">over</option>
          </SelectInput>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-muted)] p-3 text-sm font-medium text-[var(--muted)]">
        Ratio: {ratio ? `1:${ratio}` : "Add dose and yield"}
      </div>

      <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3">
        {hasField("shotTimeMode") ? (
          <div>
            <FieldLabel>Shot time mode</FieldLabel>
            <SelectInput
              value={value.shotTimeMode}
              onChange={(event) => update({ shotTimeMode: event.target.value as BrewFormState["shotTimeMode"] })}
            >
              <option value="includes_preinfusion">time includes preinfusion</option>
              <option value="excludes_preinfusion">time excludes preinfusion</option>
            </SelectInput>
          </div>
        ) : null}

        {hasField("basket") ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel>Basket Profile</FieldLabel>
              <SelectInput value={value.basketId} onChange={(event) => update({ basketId: event.target.value })}>
                <option value="">None</option>
                {baskets.map((basket) => (
                  <option key={basket.id} value={basket.id}>
                    {basket.name}
                  </option>
                ))}
              </SelectInput>
            </div>
            <div>
              <FieldLabel>Basket notes</FieldLabel>
              <TextInput value={value.basket} onChange={(event) => update({ basket: event.target.value })} />
            </div>
          </div>
        ) : null}

        {hasField("puckPrep") ? (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-muted)] p-3">
            <p className="mb-2 text-sm font-semibold text-[var(--muted)]">Puck Prep Tools</p>
            {puckPrepTools.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">Add tools in Settings to enable quick puck prep logging.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {puckPrepTools.map((tool) => {
                  const active = value.selectedPuckPrepToolIds.includes(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleToolChip(tool.id)}
                      className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${
                        active ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--line)] bg-[var(--panel)] text-[var(--ink)]"
                      }`}
                    >
                      {tool.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}

        {(hasField("temp") || hasField("pressure")) ? (
          <div className="grid grid-cols-2 gap-3">
            {hasField("temp") ? (
              <div>
                <FieldLabel>Temp C</FieldLabel>
                <TextInput value={value.tempC} onChange={(event) => update({ tempC: event.target.value })} inputMode="decimal" />
              </div>
            ) : null}
            {hasField("pressure") ? (
              <div>
                <FieldLabel>Pressure bar</FieldLabel>
                <TextInput value={value.pressureBar} onChange={(event) => update({ pressureBar: event.target.value })} inputMode="decimal" />
              </div>
            ) : null}
          </div>
        ) : null}

        {hasField("tags") ? (
          <div>
            <FieldLabel>Tags (comma separated)</FieldLabel>
            <TextInput value={value.tags} onChange={(event) => update({ tags: event.target.value })} />
          </div>
        ) : null}

        {hasField("notes") ? (
          <div>
            <FieldLabel>Notes</FieldLabel>
            <TextArea value={value.notesText} onChange={(event) => update({ notesText: event.target.value })} />
          </div>
        ) : null}
      </div>

      <Button className="w-full" onClick={onSubmit}>
        {submitLabel}
      </Button>
    </section>
  );
};
