import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import OrderStatusBadge from "./OrderStatusBadge.jsx";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDateTime } from "../../../utils/date.js";

export default function OrderDetails({ order }) {
  if (!order) return null;

  const rider = order.assignment?.rider?.user;
  const events = order.events || [];

  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <div className="stack">
        <Card title="Delivery details">
          <div className="detail-list">
            <div className="detail-item">
              <span className="detail-label">Reference</span>
              <span className="detail-value">{order.reference}</span>
            </div>
            {order.externalReference && (
              <div className="detail-item">
                <span className="detail-label">External ref</span>
                <span className="detail-value">
                  {order.externalSource || "External"} · {order.externalReference}
                </span>
              </div>
            )}
            <div className="detail-item">
              <span className="detail-label">Status</span>
              <span className="detail-value">
                <OrderStatusBadge status={order.status} />
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Customer</span>
              <span className="detail-value">{order.customerName}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone</span>
              <span className="detail-value">{order.customerPhone}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Pickup</span>
              <span className="detail-value">{order.pickupAddress}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Dropoff</span>
              <span className="detail-value">{order.dropoffAddress}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Amount</span>
              <span className="detail-value">{formatCurrency(order.amount)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Payment</span>
              <span className="detail-value">{order.paymentMethod}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Created</span>
              <span className="detail-value">{formatDateTime(order.createdAt)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Rider</span>
              <span className="detail-value">{rider?.name || "Unassigned"}</span>
            </div>
          </div>
          {order.notes && (
            <>
              <div className="divider" />
              <div className="detail-item">
                <span className="detail-label">Notes</span>
                <span className="detail-value">{order.notes}</span>
              </div>
            </>
          )}
        </Card>

        <Card title="Assignment">
          {order.assignment ? (
            <div className="detail-list">
              <div className="detail-item">
                <span className="detail-label">Rider</span>
                <span className="detail-value">{rider?.name}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Vehicle</span>
                <span className="detail-value">
                  {order.assignment.rider?.vehicleType || "—"}{" "}
                  {order.assignment.rider?.vehiclePlate
                    ? `· ${order.assignment.rider.vehiclePlate}`
                    : ""}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Assigned</span>
                <span className="detail-value">{formatDateTime(order.assignment.assignedAt)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Completed</span>
                <span className="detail-value">
                  {order.assignment.completedAt ? formatDateTime(order.assignment.completedAt) : "In progress"}
                </span>
              </div>
            </div>
          ) : (
            <p className="muted">This order has not been assigned to a rider yet.</p>
          )}
        </Card>
      </div>

      <Card title="Tracking timeline">
        {events.length === 0 ? (
          <p className="muted">No tracking events yet.</p>
        ) : (
          <ul className="timeline">
            {events.map((event) => (
              <li className="timeline-item" key={event.id}>
                <span className="timeline-dot" />
                <div className="row-between">
                  <span className="timeline-title">{event.status.replace("_", " ")}</span>
                  <Badge variant="neutral">{new Date(event.createdAt).toLocaleTimeString()}</Badge>
                </div>
                {event.note && <div className="timeline-meta">{event.note}</div>}
                <div className="timeline-meta">{formatDateTime(event.createdAt)}</div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
