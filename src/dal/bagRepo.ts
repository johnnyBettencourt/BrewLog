import { v4 as uuid } from "uuid";
import { getDb } from "../db/client";
import { nowIso } from "../lib/time";
import type { BagCreateInput, BagUpdateInput } from "../types/dto";
import type { Bag } from "../types/domain";

const deactivateAllBags = async () => {
  const db = await getDb();
  const tx = db.transaction("bags", "readwrite");
  const store = tx.objectStore("bags");
  const bags = await store.getAll();

  await Promise.all(
    bags.map((bag) =>
      store.put({
        ...bag,
        active: false,
        updatedAt: nowIso(),
      }),
    ),
  );
  await tx.done;
};

export class ReferencedBagError extends Error {
  constructor() {
    super("Bag cannot be deleted because brew sessions reference it.");
    this.name = "ReferencedBagError";
  }
}

export const bagRepo = {
  async create(input: BagCreateInput) {
    if (input.active) {
      await deactivateAllBags();
    }

    const bag: Bag = {
      id: uuid(),
      archived: false,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...input,
    };

    const db = await getDb();
    await db.put("bags", bag);
    return bag;
  },

  async getById(id: string) {
    const db = await getDb();
    return db.get("bags", id);
  },

  async list(includeArchived = false) {
    const db = await getDb();
    const all = await db.getAll("bags");
    return includeArchived ? all : all.filter((bag) => !bag.archived);
  },

  async listByCoffee(coffeeId: string, includeArchived = false) {
    const db = await getDb();
    const all = await db.getAllFromIndex("bags", "coffeeId", coffeeId);
    return includeArchived ? all : all.filter((bag) => !bag.archived);
  },

  async update(id: string, input: BagUpdateInput) {
    const db = await getDb();
    const current = await db.get("bags", id);
    if (!current) return undefined;

    if (input.active) {
      await deactivateAllBags();
    }

    const next: Bag = {
      ...current,
      ...input,
      updatedAt: nowIso(),
    };

    await db.put("bags", next);
    return next;
  },

  async archive(id: string) {
    return this.update(id, { archived: true, active: false });
  },

  async removeHard(id: string) {
    const db = await getDb();
    const referencedBrews = await db.getAllFromIndex("brews", "bagId", id);
    if (referencedBrews.length > 0) {
      throw new ReferencedBagError();
    }
    await db.delete("bags", id);
  },

  async getActive() {
    const db = await getDb();
    const activeBags = await db.getAllFromIndex("bags", "active", 1);
    return activeBags.find((bag) => !bag.archived);
  },

  async setActive(bagId: string) {
    const db = await getDb();
    const tx = db.transaction("bags", "readwrite");
    const store = tx.objectStore("bags");
    const bags = await store.getAll();

    await Promise.all(
      bags.map((bag) =>
        store.put({
          ...bag,
          active: bag.id === bagId,
          updatedAt: nowIso(),
        }),
      ),
    );

    await tx.done;
  },
};
