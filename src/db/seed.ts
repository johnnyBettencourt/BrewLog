import { v4 as uuid } from "uuid";
import { getDb } from "./client";
import { nowIso } from "../lib/time";
import type { Bag, BasketProfile, Coffee, EspressoBrew, MaintenanceTask, PuckPrepTool } from "../types/domain";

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

  const basket: BasketProfile = {
    id: uuid(),
    name: "VST 18g",
    sizeGrams: 18,
    notes: "Default basket",
    archived: false,
    createdAt,
    updatedAt: createdAt,
  };

  const toolWdt: PuckPrepTool = {
    id: uuid(),
    name: "WDT",
    category: "distribution",
    notes: "Needle distribution tool",
    archived: false,
    createdAt,
    updatedAt: createdAt,
  };

  const toolScreen: PuckPrepTool = {
    id: uuid(),
    name: "Puck Screen",
    category: "puck",
    notes: "Top screen",
    archived: false,
    createdAt,
    updatedAt: createdAt,
  };

  const brew: EspressoBrew = {
    id: uuid(),
    method: "espresso",
    bagId: bag.id,
    basketId: basket.id,
    drinkType: "espresso",
    doseGrams: 18,
    yieldGrams: 36,
    ratio: 2,
    timeSeconds: 28,
    preinfusionSeconds: 6,
    shotTimeMode: "includes_preinfusion",
    grindSetting: "2.5",
    basket: basket.name,
    puckPrep: {
      wdt: true,
      puckScreen: true,
      distributor: false,
      toolsUsed: [toolWdt.id, toolScreen.id],
      tamp: "flat",
    },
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

  const tx = db.transaction(["coffees", "bags", "baskets", "puckPrepTools", "brews", "maintenanceTasks", "meta"], "readwrite");
  await Promise.all([
    tx.objectStore("coffees").put(coffee),
    tx.objectStore("bags").put(bag),
    tx.objectStore("baskets").put(basket),
    tx.objectStore("puckPrepTools").put(toolWdt),
    tx.objectStore("puckPrepTools").put(toolScreen),
    tx.objectStore("brews").put(brew),
    tx.objectStore("maintenanceTasks").put(task),
    tx.objectStore("meta").put({ key: META_KEY, value: "true" }),
  ]);
  await tx.done;
};
