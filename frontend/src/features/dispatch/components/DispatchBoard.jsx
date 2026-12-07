import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import AssignmentCard from "./AssignmentCard.jsx";
import { formatCurrency } from "../../../utils/currency.js";

export default function DispatchBoard({
  assignments = [],
  pendingOrders = [],
  onUnassign,
  onComplete,
  busy,
}) {
  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <Card title={`Pending orders (${pendingOrders.length})`} flush>
        {pendingOrders.length === 0 ? (
          <EmptyState title="No pending orders" message="New orders waiting for a rider appear here." />
        ) : (
          <div className="simple-list">
            {pendingOrders.map((order) => (
              <div className="simple-row" key={order.id}>
                <div className="grow">
                  <div className="simple-title">{order.reference}</div>
                  <div className="simple-sub">
                    {order.customerName} · {order.pickupAddress} → {order.dropoffAddress}
                  </div>
                </div>
                <div className="text-right">
                  <div className="cell-strong">{formatCurrency(order.amount)}</div>
                  <Badge variant="warning">Pending</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title={`Active assignments (${assignments.length})`}>
        {assignments.length === 0 ? (
          <EmptyState
            title="Nothing in motion"
            message="Assign a pending order to a rider to start a delivery."
          />
        ) : (
          <div className="stack">
            {assignments.map((assignment) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                onUnassign={onUnassign}
                onComplete={onComplete}
                busy={busy}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
