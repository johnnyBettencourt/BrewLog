import { v4 as uuid } from "uuid";
import { getDb } from "../db/client";
import { nowIso } from "../lib/time";
import type { BasketCreateInput, BasketUpdateInput } from "../types/dto";
import type { BasketProfile } from "../types/domain";

export const basketRepo = {
  async create(input: BasketCreateInput) {
    const basket: BasketProfile = {
      id: uuid(),
      archived: false,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...input,
    };
    const db = await getDb();
    await db.put("baskets", basket);
    return basket;
  },

  async getById(id: string) {
    const db = await getDb();
    return db.get("baskets", id);
  },

  async list(includeArchived = false) {
    const db = await getDb();
    const all = await db.getAll("baskets");
    return includeArchived ? all : all.filter((basket) => !basket.archived);
  },

  async update(id: string, input: BasketUpdateInput) {
    const db = await getDb();
    const current = await db.get("baskets", id);
    if (!current) return undefined;
    const next: BasketProfile = {
      ...current,
      ...input,
      updatedAt: nowIso(),
    };
    await db.put("baskets", next);
    return next;
  },

  async archive(id: string) {
    return this.update(id, { archived: true });
  },
};

