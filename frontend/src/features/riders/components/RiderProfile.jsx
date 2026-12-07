import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatDateTime } from "../../../utils/date.js";

export default function RiderProfile({ rider }) {
  if (!rider) return null;

  const assignments = rider.assignments || [];

  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <Card title="Rider profile">
        <div className="detail-list">
          <div className="detail-item">
            <span className="detail-label">Name</span>
            <span className="detail-value">{rider.user?.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{rider.user?.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{rider.user?.phone || "—"}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Vehicle</span>
            <span className="detail-value">
              {rider.vehicleType || "—"} {rider.vehiclePlate ? `· ${rider.vehiclePlate}` : ""}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Availability</span>
            <span className="detail-value">
              <Badge variant={rider.isAvailable ? "success" : "neutral"}>
                {rider.isAvailable ? "Available" : "On delivery"}
              </Badge>
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Joined</span>
            <span className="detail-value">{formatDateTime(rider.createdAt)}</span>
          </div>
        </div>
      </Card>

      <Card title="Delivery history" flush>
        {assignments.length === 0 ? (
          <EmptyState title="No deliveries yet" message="Assignments will appear here." />
        ) : (
          <div className="simple-list">
            {assignments.map((assignment) => (
              <div className="simple-row" key={assignment.id}>
                <div className="grow">
                  <div className="simple-title">{assignment.order?.reference}</div>
                  <div className="simple-sub">
                    {assignment.order?.customerName} · {formatDateTime(assignment.assignedAt)}
                  </div>
                </div>
                <Badge variant={STATUS_VARIANTS[assignment.order?.status] || "neutral"}>
                  {STATUS_LABELS[assignment.order?.status] || "Assigned"}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
