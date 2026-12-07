import { NavLink } from "react-router-dom";
import { useAuth } from "../../features/auth/authHooks.js";
import { ROUTE_PATHS } from "../../routes/routePaths.js";

const links = [
  { to: ROUTE_PATHS.dashboard, label: "Home", roles: ["ADMIN", "DISPATCHER", "RIDER", "CUSTOMER"] },
  { to: ROUTE_PATHS.orders, label: "Orders", roles: ["ADMIN", "DISPATCHER"] },
  { to: ROUTE_PATHS.dispatch, label: "Dispatch", roles: ["ADMIN", "DISPATCHER"] },
  { to: ROUTE_PATHS.riders, label: "Riders", roles: ["ADMIN", "DISPATCHER"] },
  { to: ROUTE_PATHS.riderPortal, label: "Deliveries", roles: ["RIDER"] },
  { to: ROUTE_PATHS.tracking, label: "Track", roles: ["ADMIN", "DISPATCHER", "RIDER", "CUSTOMER"] },
  { to: ROUTE_PATHS.settings, label: "Settings", roles: ["ADMIN", "DISPATCHER", "RIDER", "CUSTOMER"] },
];

export default function MobileNavigation() {
  const { user } = useAuth();
  const items = links.filter((link) => link.roles.includes(user?.role)).slice(0, 5);

  return (
    <nav className="mobile-nav">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === ROUTE_PATHS.dashboard}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <span className="nav-dot" />
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
