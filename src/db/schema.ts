import type { DBSchema } from "idb";
import type { Bag, BasketProfile, Coffee, EspressoBrew, MaintenanceTask } from "../types/domain";

export const DB_NAME = "brewlog-db";
export const DB_VERSION = 2;

export interface BrewLogSchema extends DBSchema {
  coffees: {
    key: string;
    value: Coffee;
  };
  bags: {
    key: string;
    value: Bag;
    indexes: {
      coffeeId: string;
      active: number;
    };
  };
  brews: {
    key: string;
    value: EspressoBrew;
    indexes: {
      createdAt: string;
      bagId: string;
    };
  };
  maintenanceTasks: {
    key: string;
    value: MaintenanceTask;
    indexes: {
      nextDueAt: string;
    };
  };
  baskets: {
    key: string;
    value: BasketProfile;
  };
  meta: {
    key: string;
    value: {
      key: string;
      value: string;
    };
  };
}
