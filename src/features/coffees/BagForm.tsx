import { Button } from "../../components/ui/Button";
import { FieldLabel, TextArea, TextInput } from "../../components/ui/Field";

interface BagFormProps {
  title?: string;
  submitLabel?: string;
  label: string;
  roastDate: string;
  openDate: string;
  notes: string;
  active: boolean;
  onChange: (patch: Partial<{ label: string; roastDate: string; openDate: string; notes: string; active: boolean }>) => void;
  onSubmit: () => void;
}

export const BagForm = ({
  title = "Add Bag",
  submitLabel = "Save bag",
  label,
  roastDate,
  openDate,
  notes,
  active,
  onChange,
  onSubmit,
}: BagFormProps) => (
  <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
    <h2 className="text-base font-semibold text-[var(--ink)]">{title}</h2>
    <div>
      <FieldLabel>Label</FieldLabel>
      <TextInput value={label} onChange={(event) => onChange({ label: event.target.value })} />
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div>
        <FieldLabel>Roast date</FieldLabel>
        <TextInput type="date" value={roastDate} onChange={(event) => onChange({ roastDate: event.target.value })} />
      </div>
      <div>
        <FieldLabel>Open date</FieldLabel>
        <TextInput type="date" value={openDate} onChange={(event) => onChange({ openDate: event.target.value })} />
      </div>
    </div>
    <div>
      <label className="flex min-h-12 items-center gap-2 text-sm font-medium text-[var(--muted)]">
        <input type="checkbox" checked={active} onChange={(event) => onChange({ active: event.target.checked })} />
        Set as active bag
      </label>
    </div>
    <div>
      <FieldLabel>Notes</FieldLabel>
      <TextArea value={notes} onChange={(event) => onChange({ notes: event.target.value })} />
    </div>
    <Button className="w-full" onClick={onSubmit}>
      {submitLabel}
    </Button>
  </div>
);
