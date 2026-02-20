import { deleteDB, openDB } from "idb";
import { runMigrations } from "./migrations";
import { DB_NAME, DB_VERSION, type BrewLogSchema } from "./schema";

let dbPromise: ReturnType<typeof openDB<BrewLogSchema>> | null = null;

export const getDb = () => {
  if (!dbPromise) {
    dbPromise = openDB<BrewLogSchema>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion) {
        runMigrations(db, oldVersion);
      },
    });
  }

  return dbPromise;
};

export const resetDbForTests = async () => {
  if (dbPromise) {
    const db = await dbPromise;
    db.close();
    dbPromise = null;
  }

  await deleteDB(DB_NAME);
};
