import { beforeEach, describe, expect, it } from "vitest";
import { resetDbForTests } from "../../db/client";
import { puckPrepToolRepo } from "../puckPrepToolRepo";

describe("puckPrepToolRepo", () => {
  beforeEach(async () => {
    await resetDbForTests();
  });

  it("creates and lists owned puck prep tools", async () => {
    await puckPrepToolRepo.create({ name: "WDT", category: "distribution" });
    const tools = await puckPrepToolRepo.list();

    expect(tools).toHaveLength(1);
    expect(tools[0]?.name).toBe("WDT");
  });

  it("archives tools", async () => {
    const tool = await puckPrepToolRepo.create({ name: "Puck Screen" });
    await puckPrepToolRepo.archive(tool.id);

    expect(await puckPrepToolRepo.list()).toHaveLength(0);
    expect((await puckPrepToolRepo.list(true))[0]?.archived).toBe(true);
  });
});
