import { formatDateTime } from "../../../utils/date.js";

export default function NotificationList({ notifications = [], loading = false, onRead }) {
  if (loading) {
    return <div className="notif-item muted">Loading notifications...</div>;
  }

  if (!notifications.length) {
    return <div className="notif-item muted">You have no notifications.</div>;
  }

  return (
    <div className="notif-list">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notif-item ${notification.isRead ? "" : "unread"}`.trim()}
          onClick={() => !notification.isRead && onRead?.(notification.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !notification.isRead) onRead?.(notification.id);
          }}
        >
          <div className="notif-title">{notification.title}</div>
          <div className="notif-message">{notification.message}</div>
          <div className="notif-time">{formatDateTime(notification.createdAt)}</div>
        </div>
      ))}
    </div>
  );
}
