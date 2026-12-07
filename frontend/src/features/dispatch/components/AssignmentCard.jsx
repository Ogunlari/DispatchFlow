import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDateTime } from "../../../utils/date.js";

export default function AssignmentCard({ assignment, onUnassign, onComplete, busy }) {
  const { order, rider } = assignment;
  const completed = Boolean(assignment.completedAt);

  return (
    <div className="assignment-card">
      <div className="row-between">
        <div>
          <div className="cell-strong">{order?.reference}</div>
          <div className="cell-muted">{order?.customerName}</div>
        </div>
        <Badge variant={STATUS_VARIANTS[order?.status] || "neutral"}>
          {STATUS_LABELS[order?.status] || "Assigned"}
        </Badge>
      </div>

      <div className="cell-muted">
        {order?.pickupAddress} → {order?.dropoffAddress}
      </div>

      <div className="row-between">
        <span className="chip">
          Rider: {rider?.user?.name || "—"}
          {rider?.vehiclePlate ? ` · ${rider.vehiclePlate}` : ""}
        </span>
        <span className="cell-strong">{formatCurrency(order?.amount)}</span>
      </div>

      <div className="cell-muted">Assigned {formatDateTime(assignment.assignedAt)}</div>

      <div className="table-actions">
        {completed ? (
          <Badge variant="success">Completed {formatDateTime(assignment.completedAt)}</Badge>
        ) : (
          <>
            <Button variant="secondary" size="sm" onClick={() => onComplete?.(assignment)} disabled={busy}>
              Mark delivered
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onUnassign?.(assignment)} disabled={busy}>
              Unassign
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
