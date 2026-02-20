import { Button } from "../../components/ui/Button";
import { FieldLabel, TextArea, TextInput } from "../../components/ui/Field";

interface CoffeeFormProps {
  roaster: string;
  name: string;
  origin: string;
  process: string;
  notes: string;
  onChange: (patch: Partial<{ roaster: string; name: string; origin: string; process: string; notes: string }>) => void;
  onSubmit: () => void;
}

export const CoffeeForm = ({ roaster, name, origin, process, notes, onChange, onSubmit }: CoffeeFormProps) => (
  <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
    <h2 className="text-base font-semibold text-[var(--ink)]">Add Coffee</h2>
    <div>
      <FieldLabel>Roaster</FieldLabel>
      <TextInput value={roaster} onChange={(event) => onChange({ roaster: event.target.value })} />
    </div>
    <div>
      <FieldLabel>Name</FieldLabel>
      <TextInput value={name} onChange={(event) => onChange({ name: event.target.value })} />
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div>
        <FieldLabel>Origin</FieldLabel>
        <TextInput value={origin} onChange={(event) => onChange({ origin: event.target.value })} />
      </div>
      <div>
        <FieldLabel>Process</FieldLabel>
        <TextInput value={process} onChange={(event) => onChange({ process: event.target.value })} />
      </div>
    </div>
    <div>
      <FieldLabel>Notes</FieldLabel>
      <TextArea value={notes} onChange={(event) => onChange({ notes: event.target.value })} />
    </div>
    <Button className="w-full" onClick={onSubmit}>
      Save coffee
    </Button>
  </div>
);
