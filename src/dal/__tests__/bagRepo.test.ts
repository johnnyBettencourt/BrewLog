import { beforeEach, describe, expect, it } from "vitest";
import { bagRepo, ReferencedBagError } from "../bagRepo";
import { brewRepo } from "../brewRepo";
import { coffeeRepo } from "../coffeeRepo";
import { resetDbForTests } from "../../db/client";

describe("bagRepo", () => {
  beforeEach(async () => {
    await resetDbForTests();
  });

  it("keeps only one active bag when creating multiple active bags", async () => {
    const coffee = await coffeeRepo.create({ roaster: "A", name: "B" });

    await bagRepo.create({ coffeeId: coffee.id, label: "Bag 1", active: true });
    const bag2 = await bagRepo.create({ coffeeId: coffee.id, label: "Bag 2", active: true });

    const bags = await bagRepo.list(true);
    const activeBags = bags.filter((bag) => bag.active);

    expect(activeBags).toHaveLength(1);
    expect(activeBags[0]?.id).toBe(bag2.id);
  });

  it("setActive marks target bag active and deactivates others", async () => {
    const coffee = await coffeeRepo.create({ roaster: "A", name: "B" });
    const bag1 = await bagRepo.create({ coffeeId: coffee.id, label: "Bag 1", active: true });
    const bag2 = await bagRepo.create({ coffeeId: coffee.id, label: "Bag 2", active: false });

    await bagRepo.setActive(bag2.id);

    const updatedBag1 = await bagRepo.getById(bag1.id);
    const updatedBag2 = await bagRepo.getById(bag2.id);

    expect(updatedBag1?.active).toBe(false);
    expect(updatedBag2?.active).toBe(true);
    expect((await bagRepo.getActive())?.id).toBe(bag2.id);
  });

  it("throws when hard-deleting a bag referenced by brews", async () => {
    const coffee = await coffeeRepo.create({ roaster: "A", name: "B" });
    const bag = await bagRepo.create({ coffeeId: coffee.id, label: "Bag 1", active: true });
    await brewRepo.create({ bagId: bag.id, drinkType: "espresso" });

    await expect(bagRepo.removeHard(bag.id)).rejects.toBeInstanceOf(ReferencedBagError);
  });
});
