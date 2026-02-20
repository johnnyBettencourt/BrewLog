import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./layout";
import { BrewDetailPage } from "../features/brews/BrewDetailPage";
import { BrewsListPage } from "../features/brews/BrewsListPage";
import { NewBrewPage } from "../features/brews/NewBrewPage";
import { CoffeeDetailPage } from "../features/coffees/CoffeeDetailPage";
import { CoffeesPage } from "../features/coffees/CoffeesPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { ExportPage } from "../features/export/ExportPage";
import { HomeRedirect } from "../features/home/HomeRedirect";
import { MaintenancePage } from "../features/maintenance/MaintenancePage";
import { SettingsPage } from "../features/settings/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomeRedirect /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "brew/new", element: <NewBrewPage /> },
      { path: "brews", element: <BrewsListPage /> },
      { path: "brews/:id", element: <BrewDetailPage /> },
      { path: "coffees", element: <CoffeesPage /> },
      { path: "coffees/:coffeeId", element: <CoffeeDetailPage /> },
      { path: "maintenance", element: <MaintenancePage /> },
      { path: "export", element: <ExportPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);
