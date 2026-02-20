import { v4 as uuid } from "uuid";
import { getDb } from "../db/client";
import { computeRatio } from "../lib/numbers";
import { nowIso } from "../lib/time";
import type { BrewCreateInput, BrewFilter, BrewUpdateInput } from "../types/dto";
import type { EspressoBrew } from "../types/domain";

export const brewRepo = {
  async create(input: BrewCreateInput) {
    const createdAt = input.createdAt ?? nowIso();

    const brew: EspressoBrew = {
      id: uuid(),
      method: "espresso",
      createdAt,
      updatedAt: nowIso(),
      ...input,
      ratio: computeRatio(input.doseGrams, input.yieldGrams),
    };

    const db = await getDb();
    await db.put("brews", brew);
    return brew;
  },

  async getById(id: string) {
    const db = await getDb();
    return db.get("brews", id);
  },

  async list() {
    const db = await getDb();
    const all = await db.getAll("brews");
    return all.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  },

  async filter(filter: BrewFilter) {
    const all = await this.list();

    return all.filter((brew) => {
      if (filter.bagId && brew.bagId !== filter.bagId) return false;
      if (filter.rating && brew.tasting?.overall !== filter.rating) return false;
      if (filter.dateFrom && brew.createdAt < filter.dateFrom) return false;
      if (filter.dateTo && brew.createdAt > filter.dateTo) return false;
      return true;
    });
  },

  async update(id: string, input: BrewUpdateInput) {
    const db = await getDb();
    const current = await db.get("brews", id);
    if (!current) return undefined;

    const next: EspressoBrew = {
      ...current,
      ...input,
      ratio: computeRatio(input.doseGrams ?? current.doseGrams, input.yieldGrams ?? current.yieldGrams),
      updatedAt: nowIso(),
    };

    await db.put("brews", next);
    return next;
  },

  async delete(id: string) {
    const db = await getDb();
    await db.delete("brews", id);
  },
};
