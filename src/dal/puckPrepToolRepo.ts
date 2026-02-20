import { v4 as uuid } from "uuid";
import { getDb } from "../db/client";
import { nowIso } from "../lib/time";
import type { PuckPrepToolCreateInput, PuckPrepToolUpdateInput } from "../types/dto";
import type { PuckPrepTool } from "../types/domain";

export const puckPrepToolRepo = {
  async create(input: PuckPrepToolCreateInput) {
    const tool: PuckPrepTool = {
      id: uuid(),
      archived: false,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...input,
    };
    const db = await getDb();
    await db.put("puckPrepTools", tool);
    return tool;
  },

  async getById(id: string) {
    const db = await getDb();
    return db.get("puckPrepTools", id);
  },

  async list(includeArchived = false) {
    const db = await getDb();
    const all = await db.getAll("puckPrepTools");
    return includeArchived ? all : all.filter((tool) => !tool.archived);
  },

  async update(id: string, input: PuckPrepToolUpdateInput) {
    const db = await getDb();
    const current = await db.get("puckPrepTools", id);
    if (!current) return undefined;
    const next: PuckPrepTool = {
      ...current,
      ...input,
      updatedAt: nowIso(),
    };
    await db.put("puckPrepTools", next);
    return next;
  },

  async archive(id: string) {
    return this.update(id, { archived: true });
  },
};
