import LandingPage from "@/components/LandingPage";
import AcousticsPage from "@/components/pages/AcousticsPage";
import CeilingsPage from "@/components/pages/CeilingsPage";
import FloordingsPage from "@/components/pages/FloordingsPage";
import LightingPage from "@/components/pages/LightingPage";
import PartitionsPage from "@/components/pages/PartitionsPage";
import WallPanelsPage from "@/components/pages/WallPanelsPage";
import WoodWorksPage from "@/components/pages/WoodWorksPage";
import { Toaster } from "@/components/ui/sonner";
import {
  RouterProvider,
  createBrowserHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const acousticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/acoustics",
  component: AcousticsPage,
});

const ceilingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ceilings",
  component: CeilingsPage,
});

const floordingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/floorings",
  component: FloordingsPage,
});

const wallPanelsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wall-panels",
  component: WallPanelsPage,
});

const partitionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/partitions",
  component: PartitionsPage,
});

const lightingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lighting",
  component: LightingPage,
});

const woodWorksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wood-works",
  component: WoodWorksPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  acousticsRoute,
  ceilingsRoute,
  floordingsRoute,
  wallPanelsRoute,
  partitionsRoute,
  lightingRoute,
  woodWorksRoute,
]);

const history = createBrowserHistory();
const router = createRouter({ routeTree, history });

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </>
  );
}
