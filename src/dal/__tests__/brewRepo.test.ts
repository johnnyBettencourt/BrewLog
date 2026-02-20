import { beforeEach, describe, expect, it } from "vitest";
import { bagRepo } from "../bagRepo";
import { brewRepo } from "../brewRepo";
import { coffeeRepo } from "../coffeeRepo";
import { resetDbForTests } from "../../db/client";

describe("brewRepo", () => {
  beforeEach(async () => {
    await resetDbForTests();
  });

  it("computes ratio on create", async () => {
    const brew = await brewRepo.create({
      doseGrams: 18,
      yieldGrams: 36,
      drinkType: "espresso",
      preinfusionSeconds: 6,
      shotTimeMode: "includes_preinfusion",
      puckPrep: {
        toolsUsed: ["tool-1", "tool-2"],
      },
    });
    expect(brew.ratio).toBe(2);
    expect(brew.preinfusionSeconds).toBe(6);
    expect(brew.shotTimeMode).toBe("includes_preinfusion");
    expect(brew.puckPrep?.toolsUsed).toEqual(["tool-1", "tool-2"]);
  });

  it("filters by bag and rating", async () => {
    const coffee = await coffeeRepo.create({ roaster: "A", name: "B" });
    const bag1 = await bagRepo.create({ coffeeId: coffee.id, label: "Bag 1", active: false });
    const bag2 = await bagRepo.create({ coffeeId: coffee.id, label: "Bag 2", active: false });

    await brewRepo.create({ bagId: bag1.id, drinkType: "espresso", tasting: { overall: 4 } });
    await brewRepo.create({ bagId: bag2.id, drinkType: "espresso", tasting: { overall: 3 } });

    const byBag = await brewRepo.filter({ bagId: bag1.id });
    const byRating = await brewRepo.filter({ rating: 3 });

    expect(byBag).toHaveLength(1);
    expect(byBag[0]?.bagId).toBe(bag1.id);
    expect(byRating).toHaveLength(1);
    expect(byRating[0]?.tasting?.overall).toBe(3);
  });
});
