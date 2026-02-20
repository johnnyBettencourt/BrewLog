export type IsoDateTime = string;
export type BrewMethod = "espresso";
export type MaintenanceStatus = "ok" | "due_soon" | "overdue";

export interface Coffee {
  id: string;
  roaster: string;
  name: string;
  origin?: string;
  process?: string;
  notes?: string;
  archived: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface Bag {
  id: string;
  coffeeId: string;
  label?: string;
  roastDate?: string;
  openDate?: string;
  active: boolean;
  notes?: string;
  archived: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface EspressoBrew {
  id: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
  method: BrewMethod;
  bagId?: string;
  drinkType?: "espresso" | "americano" | "latte" | "cappuccino" | "other";
  doseGrams?: number;
  yieldGrams?: number;
  ratio?: number;
  timeSeconds?: number;
  grindSetting?: string;
  basket?: string;
  puckPrep?: {
    wdt?: boolean;
    puckScreen?: boolean;
    tamp?: string;
    notes?: string;
  };
  tempC?: number | null;
  pressureBar?: number | null;
  tasting?: {
    overall?: number;
    extractionNote?: "under" | "balanced" | "over" | "unknown";
    notesText?: string;
  };
  tags?: string[];
}

export interface MaintenanceTask {
  id: string;
  toolName: string;
  taskName: string;
  intervalDays: number;
  lastCompletedAt?: IsoDateTime;
  nextDueAt?: IsoDateTime;
  notes?: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface ExportPayload {
  coffees: Coffee[];
  bags: Bag[];
  brews: EspressoBrew[];
  maintenanceTasks: MaintenanceTask[];
}
