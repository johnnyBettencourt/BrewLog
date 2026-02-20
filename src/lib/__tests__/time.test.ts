import { describe, expect, it } from "vitest";
import { computeNextDueAt, maintenanceStatus } from "../time";

describe("time helpers", () => {
  it("computes next due date from last completed date", () => {
    const next = computeNextDueAt("2026-02-01T12:00:00.000Z", 7);
    expect(next).toBe("2026-02-08T12:00:00.000Z");
  });

  it("returns overdue when due date is in the past", () => {
    expect(maintenanceStatus("2000-01-01T00:00:00.000Z")).toBe("overdue");
  });
});
