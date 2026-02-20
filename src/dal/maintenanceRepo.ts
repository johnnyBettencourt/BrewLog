import { v4 as uuid } from "uuid";
import { getDb } from "../db/client";
import { computeNextDueAt, nowIso } from "../lib/time";
import type { MaintenanceCreateInput, MaintenanceUpdateInput } from "../types/dto";
import type { MaintenanceTask } from "../types/domain";

export const maintenanceRepo = {
  async create(input: MaintenanceCreateInput) {
    const task: MaintenanceTask = {
      id: uuid(),
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...input,
      nextDueAt: computeNextDueAt(input.lastCompletedAt, input.intervalDays),
    };

    const db = await getDb();
    await db.put("maintenanceTasks", task);
    return task;
  },

  async getById(id: string) {
    const db = await getDb();
    return db.get("maintenanceTasks", id);
  },

  async list() {
    const db = await getDb();
    const all = await db.getAll("maintenanceTasks");
    return all.sort((a, b) => (a.nextDueAt ?? "") > (b.nextDueAt ?? "") ? 1 : -1);
  },

  async update(id: string, input: MaintenanceUpdateInput) {
    const db = await getDb();
    const current = await db.get("maintenanceTasks", id);
    if (!current) return undefined;

    const intervalDays = input.intervalDays ?? current.intervalDays;
    const lastCompletedAt = input.lastCompletedAt ?? current.lastCompletedAt;

    const next: MaintenanceTask = {
      ...current,
      ...input,
      intervalDays,
      lastCompletedAt,
      nextDueAt: computeNextDueAt(lastCompletedAt, intervalDays),
      updatedAt: nowIso(),
    };

    await db.put("maintenanceTasks", next);
    return next;
  },

  async markComplete(id: string) {
    const completedAt = nowIso();
    return this.update(id, { lastCompletedAt: completedAt });
  },

  async delete(id: string) {
    const db = await getDb();
    await db.delete("maintenanceTasks", id);
  },
};
