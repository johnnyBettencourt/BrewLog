import type { EspressoBrew } from "../types/domain";

const escape = (value: unknown) => {
  if (value === undefined || value === null) return "";
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
};

export const brewsToCsv = (brews: EspressoBrew[]) => {
  const headers = [
    "id",
    "createdAt",
    "bagId",
    "drinkType",
    "doseGrams",
    "yieldGrams",
    "ratio",
    "timeSeconds",
    "preinfusionSeconds",
    "shotTimeMode",
    "grindSetting",
    "basketId",
    "basket",
    "wdt",
    "puckScreen",
    "distributor",
    "toolsUsed",
    "tempC",
    "pressureBar",
    "overall",
    "extractionNote",
    "notesText",
    "tags",
  ];

  const rows = brews.map((brew) => [
    brew.id,
    brew.createdAt,
    brew.bagId,
    brew.drinkType,
    brew.doseGrams,
    brew.yieldGrams,
    brew.ratio,
    brew.timeSeconds,
    brew.preinfusionSeconds,
    brew.shotTimeMode,
    brew.grindSetting,
    brew.basketId,
    brew.basket,
    brew.puckPrep?.wdt,
    brew.puckPrep?.puckScreen,
    brew.puckPrep?.distributor,
    brew.puckPrep?.toolsUsed?.join("|"),
    brew.tempC,
    brew.pressureBar,
    brew.tasting?.overall,
    brew.tasting?.extractionNote,
    brew.tasting?.notesText,
    brew.tags?.join("|"),
  ]);

  return [headers, ...rows].map((row) => row.map(escape).join(",")).join("\n");
};

export const triggerDownload = (filename: string, content: string, type: string) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};
