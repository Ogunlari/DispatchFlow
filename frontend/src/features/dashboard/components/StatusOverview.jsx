import Card from "../../../components/ui/Card.jsx";
import { STATUS_LABELS } from "../../../lib/constants.js";

const STATUS_COLORS = {
  PENDING: "#d97706",
  ASSIGNED: "#0284c7",
  PICKED_UP: "#6366f1",
  IN_TRANSIT: "#4f46e5",
  DELIVERED: "#16a34a",
  CANCELLED: "#dc2626",
};

export default function StatusOverview({ breakdown = [], total = 0, onSelect }) {
  const sorted = [...breakdown].sort((a, b) => b.count - a.count);

  return (
    <Card title="Status overview">
      <div className="status-bar">
        {sorted.length === 0 && <div className="status-bar-empty" />}
        {sorted.map((item) => (
          <button
            key={item.status}
            type="button"
            className="status-seg"
            style={{
              width: total ? `${(item.count / total) * 100}%` : "0%",
              backgroundColor: STATUS_COLORS[item.status] || "#94a3b8",
            }}
            title={`${STATUS_LABELS[item.status] || item.status}: ${item.count}`}
            onClick={() => onSelect?.(item.status)}
          />
        ))}
      </div>
      <div className="status-legend">
        {sorted.map((item) => (
          <button
            type="button"
            key={item.status}
            className="status-legend-item"
            onClick={() => onSelect?.(item.status)}
          >
            <span className="dot" style={{ backgroundColor: STATUS_COLORS[item.status] || "#94a3b8" }} />
            <span className="status-legend-label">{STATUS_LABELS[item.status] || item.status}</span>
            <span className="status-legend-value">{item.count}</span>
          </button>
        ))}
        {sorted.length === 0 && <span className="cell-muted">No orders yet</span>}
      </div>
    </Card>
  );
}
