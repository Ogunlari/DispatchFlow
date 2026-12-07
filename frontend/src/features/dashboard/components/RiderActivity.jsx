import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatDateTime } from "../../../utils/date.js";

export default function RiderActivity({ items = [] }) {
  return (
    <Card title="Rider activity" flush>
      {items.length === 0 ? (
        <EmptyState title="No rider activity" message="Assignments will show up here." />
      ) : (
        <div className="simple-list">
          {items.map((assignment) => (
            <div className="simple-row" key={assignment.id}>
              <div className="avatar sm">
                {assignment.rider?.user?.name?.charAt(0)?.toUpperCase() || "R"}
              </div>
              <div className="grow">
                <div className="simple-title">{assignment.rider?.user?.name || "Rider"}</div>
                <div className="simple-sub">
                  {assignment.order?.reference} · {formatDateTime(assignment.assignedAt)}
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
  );
}
