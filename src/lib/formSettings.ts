import type { BrewFormSettings } from "../types/settings";
import { defaultBrewFormSettings } from "../types/settings";

const KEY = "brewlog:settings:brew-form";
const ALLOWED_FIELDS = new Set(defaultBrewFormSettings.visibleFields);

const cleanSettings = (input: BrewFormSettings): BrewFormSettings => {
  const visibleFields = Array.from(new Set(input.visibleFields.filter((field) => ALLOWED_FIELDS.has(field))));
  return {
    showAdvancedByDefault: !!input.showAdvancedByDefault,
    visibleFields,
  };
};

export const getBrewFormSettings = (): BrewFormSettings => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultBrewFormSettings;
    const parsed = JSON.parse(raw) as BrewFormSettings;
    return cleanSettings({ ...defaultBrewFormSettings, ...parsed });
  } catch {
    return defaultBrewFormSettings;
  }
};

export const setBrewFormSettings = (settings: BrewFormSettings) => {
  localStorage.setItem(KEY, JSON.stringify(cleanSettings(settings)));
};
