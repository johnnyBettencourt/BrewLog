import { useEffect, useState } from "react";
import { maintenanceRepo } from "../../dal";
import { SecondaryButton } from "../../components/ui/Button";
import { FieldLabel, TextArea, TextInput } from "../../components/ui/Field";
import { distanceFromNow, maintenanceStatus } from "../../lib/time";
import type { MaintenanceTask } from "../../types/domain";

const statusColors: Record<string, string> = {
  ok: "bg-emerald-900/40 text-emerald-200",
  due_soon: "bg-amber-900/40 text-amber-200",
  overdue: "bg-red-900/40 text-red-200",
};

export const MaintenancePage = () => {
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [form, setForm] = useState({ toolName: "", taskName: "", intervalDays: "7", notes: "" });

  const load = async () => {
    const all = await maintenanceRepo.list();
    setTasks(all);
  };

  useEffect(() => {
    void load();
  }, []);

  const createTask = async () => {
    if (!form.toolName.trim() || !form.taskName.trim()) return;

    await maintenanceRepo.create({
      toolName: form.toolName,
      taskName: form.taskName,
      intervalDays: Number(form.intervalDays) || 7,
      notes: form.notes || undefined,
    });

    setForm({ toolName: "", taskName: "", intervalDays: "7", notes: "" });
    await load();
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">Maintenance</h1>

      <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel>Tool</FieldLabel>
            <TextInput value={form.toolName} onChange={(event) => setForm((prev) => ({ ...prev, toolName: event.target.value }))} />
          </div>
          <div>
            <FieldLabel>Task</FieldLabel>
            <TextInput value={form.taskName} onChange={(event) => setForm((prev) => ({ ...prev, taskName: event.target.value }))} />
          </div>
        </div>
        <div>
          <FieldLabel>Interval (days)</FieldLabel>
          <TextInput value={form.intervalDays} onChange={(event) => setForm((prev) => ({ ...prev, intervalDays: event.target.value }))} inputMode="numeric" />
        </div>
        <div>
          <FieldLabel>Notes</FieldLabel>
          <TextArea value={form.notes} onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))} />
        </div>
        <SecondaryButton className="w-full" onClick={createTask}>
          Add task
        </SecondaryButton>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => {
          const status = maintenanceStatus(task.nextDueAt);
          return (
            <div key={task.id} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-[var(--ink)]">{task.toolName}: {task.taskName}</p>
                <span className={`rounded-full px-2 py-1 text-xs ${statusColors[status]}`}>{status.replace("_", " ")}</span>
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">Every {task.intervalDays} days</p>
              <p className="text-sm text-[var(--muted)]">Due {distanceFromNow(task.nextDueAt)}</p>
              <div className="mt-2 flex gap-2">
                <SecondaryButton onClick={() => void maintenanceRepo.markComplete(task.id).then(load)}>Mark complete</SecondaryButton>
                <SecondaryButton className="border-red-700 text-red-300" onClick={() => void maintenanceRepo.delete(task.id).then(load)}>
                  Delete
                </SecondaryButton>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
