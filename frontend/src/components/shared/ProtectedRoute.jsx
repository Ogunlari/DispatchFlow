import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../features/auth/authHooks.js";
import { ROUTE_PATHS } from "../../routes/routePaths.js";
import Loader from "./Loader.jsx";

export default function ProtectedRoute({ roles }) {
  const { user, token, status } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to={ROUTE_PATHS.login} state={{ from: location }} replace />;
  }

  if (status === "loading" && !user) {
    return <Loader label="Restoring session..." />;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to={ROUTE_PATHS.dashboard} replace />;
  }

  return <Outlet />;
}
