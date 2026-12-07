export default function EmptyState({ title = "Nothing here yet", message, action, icon = "∅" }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <div className="empty-title">{title}</div>
      {message && <p className="empty-message">{message}</p>}
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
