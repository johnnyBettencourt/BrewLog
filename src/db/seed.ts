import { v4 as uuid } from "uuid";
import { getDb } from "./client";
import { nowIso } from "../lib/time";
import type { Bag, Coffee, EspressoBrew, MaintenanceTask } from "../types/domain";

const META_KEY = "seeded_v1";

export const seedDevData = async () => {
  if (!import.meta.env.DEV) return;

  const db = await getDb();
  const seededFlag = await db.get("meta", META_KEY);
  if (seededFlag) return;

  const createdAt = nowIso();

  const coffee: Coffee = {
    id: uuid(),
    roaster: "Sample Roaster",
    name: "House Espresso",
    origin: "Colombia",
    process: "Washed",
    notes: "Seed coffee for development",
    archived: false,
    createdAt,
    updatedAt: createdAt,
  };

  const bag: Bag = {
    id: uuid(),
    coffeeId: coffee.id,
    label: "Bag A",
    roastDate: createdAt,
    openDate: createdAt,
    active: true,
    notes: "Default active bag",
    archived: false,
    createdAt,
    updatedAt: createdAt,
  };

  const brew: EspressoBrew = {
    id: uuid(),
    method: "espresso",
    bagId: bag.id,
    drinkType: "espresso",
    doseGrams: 18,
    yieldGrams: 36,
    ratio: 2,
    timeSeconds: 28,
    grindSetting: "2.5",
    basket: "18g VST",
    tasting: {
      overall: 4,
      extractionNote: "balanced",
      notesText: "Chocolate and citrus",
    },
    tags: ["seed"],
    createdAt,
    updatedAt: createdAt,
  };

  const task: MaintenanceTask = {
    id: uuid(),
    toolName: "Espresso Machine",
    taskName: "Backflush",
    intervalDays: 7,
    lastCompletedAt: createdAt,
    nextDueAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    notes: "Use detergent",
    createdAt,
    updatedAt: createdAt,
  };

  const tx = db.transaction(["coffees", "bags", "brews", "maintenanceTasks", "meta"], "readwrite");
  await Promise.all([
    tx.objectStore("coffees").put(coffee),
    tx.objectStore("bags").put(bag),
    tx.objectStore("brews").put(brew),
    tx.objectStore("maintenanceTasks").put(task),
    tx.objectStore("meta").put({ key: META_KEY, value: "true" }),
  ]);
  await tx.done;
};
