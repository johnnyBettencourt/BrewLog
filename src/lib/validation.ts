interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export const validateBrew = (payload: { doseGrams?: number; yieldGrams?: number; tastingOverall?: number }): ValidationResult => {
  const errors: string[] = [];

  if (payload.doseGrams !== undefined && payload.doseGrams <= 0) {
    errors.push("Dose must be greater than zero.");
  }

  if (payload.yieldGrams !== undefined && payload.yieldGrams <= 0) {
    errors.push("Yield must be greater than zero.");
  }

  if (payload.tastingOverall !== undefined && (payload.tastingOverall < 1 || payload.tastingOverall > 5)) {
    errors.push("Rating must be between 1 and 5.");
  }

  return { valid: errors.length === 0, errors };
};
