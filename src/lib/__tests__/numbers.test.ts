import { describe, expect, it } from "vitest";
import { computeRatio, toNumberOrUndefined } from "../numbers";

describe("number helpers", () => {
  it("returns undefined ratio for invalid input", () => {
    expect(computeRatio(0, 36)).toBeUndefined();
    expect(computeRatio(undefined, 36)).toBeUndefined();
  });

  it("computes ratio to 2 decimal places", () => {
    expect(computeRatio(19, 38)).toBe(2);
    expect(computeRatio(18, 37)).toBe(2.06);
  });

  it("parses numeric strings or returns undefined", () => {
    expect(toNumberOrUndefined("12.3")).toBe(12.3);
    expect(toNumberOrUndefined(" ")).toBeUndefined();
    expect(toNumberOrUndefined("abc")).toBeUndefined();
  });
});
