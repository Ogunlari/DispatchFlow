import { Link } from "react-router-dom";
import Badge from "../../../components/ui/Badge.jsx";
import DeliveryActions from "./DeliveryActions.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatCurrency } from "../../../utils/currency.js";

export default function DeliveryCard({ assignment, onUpdate, onProof, loading }) {
  const order = assignment.order;
  if (!order) return null;

  return (
    <div className="card">
      <div className="card-body stack">
        <div className="row-between">
          <div>
            <div className="cell-strong">{order.reference}</div>
            <div className="cell-muted">{order.customerName}</div>
          </div>
          <Badge variant={STATUS_VARIANTS[order.status]}>{STATUS_LABELS[order.status]}</Badge>
        </div>

        <div className="stack" style={{ gap: 4 }}>
          <div className="cell-muted">Pickup: {order.pickupAddress}</div>
          <div className="cell-muted">Dropoff: {order.dropoffAddress}</div>
          <div className="cell-muted">Phone: {order.customerPhone}</div>
        </div>

        <div className="row-between">
          <span className="cell-strong">{formatCurrency(order.amount)}</span>
          <span className="chip">{order.paymentMethod}</span>
        </div>

        <div className="row-between">
          <Link to={`/rider/${order.id}`} className="btn btn-secondary btn-sm">
            Details
          </Link>
          <DeliveryActions
            status={order.status}
            onUpdate={onUpdate}
            onProof={onProof}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
