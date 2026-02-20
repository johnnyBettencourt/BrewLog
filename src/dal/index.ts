import { bagRepo } from "./bagRepo";
import { basketRepo } from "./basketRepo";
import { brewRepo } from "./brewRepo";
import { coffeeRepo } from "./coffeeRepo";
import { maintenanceRepo } from "./maintenanceRepo";
import type { ExportPayload } from "../types/domain";

export { ReferencedBagError } from "./bagRepo";

export { coffeeRepo, bagRepo, basketRepo, brewRepo, maintenanceRepo };

export const getActiveBag = () => bagRepo.getActive();
export const setActiveBag = (bagId: string) => bagRepo.setActive(bagId);

export const exportAllData = async (): Promise<ExportPayload> => {
  const [coffees, bags, baskets, brews, maintenanceTasks] = await Promise.all([
    coffeeRepo.list(true),
    bagRepo.list(true),
    basketRepo.list(true),
    brewRepo.list(),
    maintenanceRepo.list(),
  ]);

  return { coffees, bags, baskets, brews, maintenanceTasks };
};
