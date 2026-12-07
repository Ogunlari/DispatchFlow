import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks.js";
import { useAuth } from "../../features/auth/authHooks.js";
import { logout } from "../../features/auth/authSlice.js";
import { ROUTE_PATHS } from "../../routes/routePaths.js";

const OPERATIONS = [
  { to: ROUTE_PATHS.dashboard, label: "Dashboard", roles: ["ADMIN", "DISPATCHER", "RIDER", "CUSTOMER"] },
  { to: ROUTE_PATHS.orders, label: "Orders", roles: ["ADMIN", "DISPATCHER"] },
  { to: ROUTE_PATHS.dispatch, label: "Dispatch board", roles: ["ADMIN", "DISPATCHER"] },
  { to: ROUTE_PATHS.riders, label: "Riders", roles: ["ADMIN", "DISPATCHER"] },
  { to: ROUTE_PATHS.riderPortal, label: "My deliveries", roles: ["RIDER"] },
  { to: ROUTE_PATHS.tracking, label: "Tracking", roles: ["ADMIN", "DISPATCHER", "RIDER", "CUSTOMER"] },
  { to: ROUTE_PATHS.reconciliation, label: "Reconciliation", roles: ["ADMIN", "DISPATCHER"] },
];

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "DF";

export default function Sidebar({ open, onNavigate }) {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const items = OPERATIONS.filter((item) => !item.roles || item.roles.includes(user?.role));

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTE_PATHS.login, { replace: true });
  };

  return (
    <aside className={`sidebar ${open ? "open" : ""}`.trim()}>
      <div className="sidebar-brand">
        <div className="brand-mark">DF</div>
        <div>
          <div className="brand-name">DispatchFlow</div>
          <div className="brand-sub">Delivery ops</div>
        </div>
      </div>

      <div className="sidebar-section">Workspace</div>
      <nav className="sidebar-nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === ROUTE_PATHS.dashboard}
            onClick={onNavigate}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`.trim()}
          >
            <span className="nav-dot" />
            {item.label}
          </NavLink>
        ))}
        <NavLink
          to={ROUTE_PATHS.settings}
          onClick={onNavigate}
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`.trim()}
        >
          <span className="nav-dot" />
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="avatar">{initials(user?.name)}</div>
          <div className="grow">
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>{user?.name || "Guest"}</div>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>{user?.role || "Unauthenticated"}</div>
          </div>
        </div>
        <button type="button" className="btn btn-ghost btn-sm btn-block" onClick={handleLogout} style={{ color: "#cbd5e1" }}>
          Sign out
        </button>
      </div>
    </aside>
  );
}
