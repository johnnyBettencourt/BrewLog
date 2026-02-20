export const computeRatio = (doseGrams?: number, yieldGrams?: number) => {
  if (!doseGrams || !yieldGrams || doseGrams <= 0) return undefined;
  return Number((yieldGrams / doseGrams).toFixed(2));
};

export const toNumberOrUndefined = (value: string) => {
  if (!value.trim()) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};
