import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks.js";
import { useAuth } from "../../features/auth/authHooks.js";
import { logout } from "../../features/auth/authSlice.js";
import { notificationsApi } from "../../features/notifications/notificationsApi.js";
import NotificationList from "../../features/notifications/components/NotificationList.jsx";
import { ROUTE_PATHS } from "../../routes/routePaths.js";

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "DF";

export default function Navbar({ onToggleSidebar }) {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const notifRef = useRef(null);

  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [notifications, setNotifications] = useState({ items: [], unreadCount: 0 });
  const [loading, setLoading] = useState(false);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const data = await notificationsApi.list();
      setNotifications(data);
    } catch {
      setNotifications({ items: [], unreadCount: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  useEffect(() => {
    if (!notifOpen && !userOpen) return undefined;
    const handleClick = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
        setUserOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [notifOpen, userOpen]);

  const handleRead = async (id) => {
    try {
      await notificationsApi.markRead(id);
      setNotifications((prev) => ({
        items: prev.items.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
        unreadCount: Math.max(0, prev.unreadCount - 1),
      }));
    } catch {
      /* ignore */
    }
  };

  const handleReadAll = async () => {
    try {
      await notificationsApi.markAllRead();
      setNotifications((prev) => ({
        items: prev.items.map((item) => ({ ...item, isRead: true })),
        unreadCount: 0,
      }));
    } catch {
      /* ignore */
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTE_PATHS.login, { replace: true });
  };

  return (
    <header className="navbar">
      <button type="button" className="hamburger" onClick={onToggleSidebar} aria-label="Toggle navigation">
        <span />
      </button>
      <div>
        <div className="navbar-heading">DispatchFlow</div>
        <div className="navbar-sub">Delivery operations workspace</div>
      </div>

      <div className="navbar-actions" ref={notifRef}>
        <div className="notif-wrap">
          <button
            type="button"
            className="icon-btn notif-button"
            onClick={() => {
              setNotifOpen((value) => !value);
              setUserOpen(false);
              if (!notifOpen) loadNotifications();
            }}
            aria-label="Notifications"
          >
            <span aria-hidden="true">N</span>
            {notifications.unreadCount > 0 && <span className="notif-count">{notifications.unreadCount}</span>}
          </button>
          {notifOpen && (
            <div className="notif-panel">
              <div className="notif-header">
                <span>Notifications</span>
                <button type="button" className="link" onClick={handleReadAll} style={{ border: "none", background: "none", fontSize: 12 }}>
                  Mark all read
                </button>
              </div>
              <NotificationList
                notifications={notifications.items}
                loading={loading}
                onRead={handleRead}
              />
            </div>
          )}
        </div>

        <div className="notif-wrap">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setUserOpen((value) => !value);
              setNotifOpen(false);
            }}
            aria-label="Account menu"
          >
            <span style={{ fontSize: 12, fontWeight: 700 }}>{initials(user?.name)}</span>
          </button>
          {userOpen && (
            <div className="dropdown-menu">
              <div style={{ padding: "8px 11px" }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{user?.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{user?.email}</div>
              </div>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setUserOpen(false);
                  navigate(ROUTE_PATHS.settings);
                }}
              >
                Settings
              </button>
              <button type="button" className="dropdown-item danger" onClick={handleLogout}>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
