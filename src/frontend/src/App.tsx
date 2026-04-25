import { AppLayout } from "@/components/AppLayout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/Home"));
const BRMatchesPage = lazy(() => import("@/pages/BRMatches"));
const CSMatchesPage = lazy(() => import("@/pages/CSMatches"));
const MatchDetailPage = lazy(() => import("@/pages/MatchDetail"));
const DashboardPage = lazy(() => import("@/pages/Dashboard"));
const AdminPage = lazy(() => import("@/pages/Admin"));
const WalletPage = lazy(() => import("@/pages/Wallet"));
const PoliciesPage = lazy(() => import("@/pages/Policies"));

const rootRoute = createRootRoute({
  component: () => (
    <AppLayout>
      <Suspense
        fallback={
          <LoadingSpinner size="lg" className="min-h-[60vh]" label="Loading…" />
        }
      >
        <Outlet />
      </Suspense>
    </AppLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const brRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/br-matches",
  component: BRMatchesPage,
});
const csRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cs-matches",
  component: CSMatchesPage,
});
const matchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/match/$id",
  component: MatchDetailPage,
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});
const walletRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallet",
  component: WalletPage,
});
const policiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/policies",
  component: PoliciesPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  brRoute,
  csRoute,
  matchRoute,
  dashboardRoute,
  adminRoute,
  walletRoute,
  policiesRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
