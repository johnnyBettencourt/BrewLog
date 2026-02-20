import { v4 as uuid } from "uuid";
import type { CoffeeCreateInput, CoffeeUpdateInput } from "../types/dto";
import type { Coffee } from "../types/domain";
import { nowIso } from "../lib/time";
import { getDb } from "../db/client";

export const coffeeRepo = {
  async create(input: CoffeeCreateInput) {
    const coffee: Coffee = {
      id: uuid(),
      archived: false,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...input,
    };
    const db = await getDb();
    await db.put("coffees", coffee);
    return coffee;
  },

  async getById(id: string) {
    const db = await getDb();
    return db.get("coffees", id);
  },

  async list(includeArchived = false) {
    const db = await getDb();
    const all = await db.getAll("coffees");
    return includeArchived ? all : all.filter((coffee) => !coffee.archived);
  },

  async update(id: string, input: CoffeeUpdateInput) {
    const db = await getDb();
    const current = await db.get("coffees", id);
    if (!current) return undefined;

    const next: Coffee = {
      ...current,
      ...input,
      updatedAt: nowIso(),
    };

    await db.put("coffees", next);
    return next;
  },

  async archive(id: string) {
    return this.update(id, { archived: true });
  },

  async removeHard(id: string) {
    const db = await getDb();
    await db.delete("coffees", id);
  },
};
