import type { IDBPDatabase } from "idb";
import type { BrewLogSchema } from "./schema";

export const runMigrations = (db: IDBPDatabase<BrewLogSchema>, oldVersion: number) => {
  if (oldVersion < 1) {
    const coffeeStore = db.createObjectStore("coffees", { keyPath: "id" });
    const bagStore = db.createObjectStore("bags", { keyPath: "id" });
    const brewStore = db.createObjectStore("brews", { keyPath: "id" });
    const maintenanceStore = db.createObjectStore("maintenanceTasks", { keyPath: "id" });
    db.createObjectStore("baskets", { keyPath: "id" });
    db.createObjectStore("puckPrepTools", { keyPath: "id" });
    db.createObjectStore("meta", { keyPath: "key" });

    bagStore.createIndex("coffeeId", "coffeeId");
    bagStore.createIndex("active", "active");

    brewStore.createIndex("createdAt", "createdAt");
    brewStore.createIndex("bagId", "bagId");

    maintenanceStore.createIndex("nextDueAt", "nextDueAt");

    void coffeeStore;
  }

  if (oldVersion < 2) {
    if (!db.objectStoreNames.contains("baskets")) {
      db.createObjectStore("baskets", { keyPath: "id" });
    }
  }

  if (oldVersion < 3) {
    if (!db.objectStoreNames.contains("puckPrepTools")) {
      db.createObjectStore("puckPrepTools", { keyPath: "id" });
    }
  }
};
