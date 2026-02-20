import { bagRepo } from "./bagRepo";
import { brewRepo } from "./brewRepo";
import { coffeeRepo } from "./coffeeRepo";
import { maintenanceRepo } from "./maintenanceRepo";
import type { ExportPayload } from "../types/domain";

export { ReferencedBagError } from "./bagRepo";

export { coffeeRepo, bagRepo, brewRepo, maintenanceRepo };

export const getActiveBag = () => bagRepo.getActive();
export const setActiveBag = (bagId: string) => bagRepo.setActive(bagId);

export const exportAllData = async (): Promise<ExportPayload> => {
  const [coffees, bags, brews, maintenanceTasks] = await Promise.all([
    coffeeRepo.list(true),
    bagRepo.list(true),
    brewRepo.list(),
    maintenanceRepo.list(),
  ]);

  return { coffees, bags, brews, maintenanceTasks };
};
