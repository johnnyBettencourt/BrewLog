import type { Bag, BasketProfile, Coffee, EspressoBrew, MaintenanceTask, PuckPrepTool } from "./domain";

export type CoffeeCreateInput = Omit<Coffee, "id" | "createdAt" | "updatedAt" | "archived">;
export type CoffeeUpdateInput = Partial<Omit<Coffee, "id" | "createdAt">>;

export type BagCreateInput = Omit<Bag, "id" | "createdAt" | "updatedAt" | "archived">;
export type BagUpdateInput = Partial<Omit<Bag, "id" | "coffeeId" | "createdAt">>;

export type BrewCreateInput = Omit<EspressoBrew, "id" | "createdAt" | "updatedAt" | "method" | "ratio"> & {
  createdAt?: string;
};

export type BrewUpdateInput =
  Partial<Omit<EspressoBrew, "id" | "createdAt" | "updatedAt" | "method" | "ratio">> & { createdAt?: string };

export type MaintenanceCreateInput = Omit<MaintenanceTask, "id" | "createdAt" | "updatedAt" | "nextDueAt">;
export type MaintenanceUpdateInput = Partial<Omit<MaintenanceTask, "id" | "createdAt" | "updatedAt" | "nextDueAt">>;

export type BasketCreateInput = Omit<BasketProfile, "id" | "createdAt" | "updatedAt" | "archived">;
export type BasketUpdateInput = Partial<Omit<BasketProfile, "id" | "createdAt">>;
export type PuckPrepToolCreateInput = Omit<PuckPrepTool, "id" | "createdAt" | "updatedAt" | "archived">;
export type PuckPrepToolUpdateInput = Partial<Omit<PuckPrepTool, "id" | "createdAt">>;

export interface BrewFilter {
  bagId?: string;
  rating?: number;
  dateFrom?: string;
  dateTo?: string;
}
