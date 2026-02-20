import { beforeEach, describe, expect, it } from "vitest";
import { basketRepo } from "../basketRepo";
import { resetDbForTests } from "../../db/client";

describe("basketRepo", () => {
  beforeEach(async () => {
    await resetDbForTests();
  });

  it("creates and lists basket profiles", async () => {
    await basketRepo.create({ name: "VST 18g", sizeGrams: 18 });
    const baskets = await basketRepo.list();

    expect(baskets).toHaveLength(1);
    expect(baskets[0]?.name).toBe("VST 18g");
  });

  it("archives basket profiles", async () => {
    const basket = await basketRepo.create({ name: "IMS 20g" });
    await basketRepo.archive(basket.id);

    const visible = await basketRepo.list();
    const withArchived = await basketRepo.list(true);

    expect(visible).toHaveLength(0);
    expect(withArchived[0]?.archived).toBe(true);
  });
});
