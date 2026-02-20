export type BrewFieldKey =
  | "drinkType"
  | "preinfusion"
  | "shotTimeMode"
  | "basket"
  | "temp"
  | "pressure"
  | "tags"
  | "notes";

export interface BrewFormSettings {
  showAdvancedByDefault: boolean;
  visibleFields: BrewFieldKey[];
}

export const defaultBrewFormSettings: BrewFormSettings = {
  showAdvancedByDefault: false,
  visibleFields: ["drinkType", "preinfusion", "shotTimeMode", "basket", "notes"],
};
