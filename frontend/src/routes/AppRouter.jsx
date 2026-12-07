import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import ProtectedRoute from "../components/shared/ProtectedRoute.jsx";
import LoginPage from "../features/auth/pages/LoginPage.jsx";
import RegisterPage from "../features/auth/pages/RegisterPage.jsx";
import DashboardPage from "../features/dashboard/pages/DashboardPage.jsx";
import OrdersPage from "../features/orders/pages/OrdersPage.jsx";
import CreateOrderPage from "../features/orders/pages/CreateOrderPage.jsx";
import OrderDetailsPage from "../features/orders/pages/OrderDetailsPage.jsx";
import RidersPage from "../features/riders/pages/RidersPage.jsx";
import RiderDetailsPage from "../features/riders/pages/RiderDetailsPage.jsx";
import DispatchPage from "../features/dispatch/pages/DispatchPage.jsx";
import RiderDashboard from "../features/rider-portal/pages/RiderDashboard.jsx";
import DeliveryDetailsPage from "../features/rider-portal/pages/DeliveryDetailsPage.jsx";
import TrackingPage from "../features/tracking/pages/TrackingPage.jsx";
import TrackOrderPage from "../features/tracking/pages/TrackOrderPage.jsx";
import ReconciliationPage from "../features/reconciliation/pages/ReconciliationPage.jsx";
import SettingsPage from "../features/settings/pages/SettingsPage.jsx";
import { ROUTE_PATHS } from "./routePaths.js";

const MANAGERS = ["ADMIN", "DISPATCHER"];

export default function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTE_PATHS.login} element={<LoginPage />} />
      <Route path={ROUTE_PATHS.register} element={<RegisterPage />} />
      <Route path={ROUTE_PATHS.trackOrder} element={<TrackOrderPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path={ROUTE_PATHS.settings} element={<SettingsPage />} />
          <Route path={ROUTE_PATHS.tracking} element={<TrackingPage />} />

          <Route element={<ProtectedRoute roles={MANAGERS} />}>
            <Route path={ROUTE_PATHS.orders} element={<OrdersPage />} />
            <Route path={ROUTE_PATHS.createOrder} element={<CreateOrderPage />} />
            <Route path={ROUTE_PATHS.orderDetails} element={<OrderDetailsPage />} />
            <Route path={ROUTE_PATHS.riders} element={<RidersPage />} />
            <Route path={ROUTE_PATHS.riderDetails} element={<RiderDetailsPage />} />
            <Route path={ROUTE_PATHS.dispatch} element={<DispatchPage />} />
            <Route path={ROUTE_PATHS.reconciliation} element={<ReconciliationPage />} />
          </Route>

          <Route element={<ProtectedRoute roles={["RIDER"]} />}>
            <Route path={ROUTE_PATHS.riderPortal} element={<RiderDashboard />} />
            <Route path={ROUTE_PATHS.riderDelivery} element={<DeliveryDetailsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={ROUTE_PATHS.dashboard} replace />} />
    </Routes>
  );
}
