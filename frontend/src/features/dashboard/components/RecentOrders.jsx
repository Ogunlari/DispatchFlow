import { Link } from "react-router-dom";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDate } from "../../../utils/date.js";

export default function RecentOrders({ orders = [] }) {
  return (
    <Card title="Recent orders" flush actions={<Link to="/orders" className="link">View all</Link>}>
      {orders.length === 0 ? (
        <EmptyState title="No orders yet" message="New orders will appear here." />
      ) : (
        <div className="simple-list">
          {orders.map((order) => (
            <Link to={`/orders/${order.id}`} key={order.id} className="simple-row">
              <div className="grow">
                <div className="simple-title">{order.reference}</div>
                <div className="simple-sub">
                  {order.customerName} · {formatDate(order.createdAt)}
                </div>
              </div>
              <div className="text-right">
                <Badge variant={STATUS_VARIANTS[order.status]}>{STATUS_LABELS[order.status]}</Badge>
                <div className="simple-sub mt-1">{formatCurrency(order.amount)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}
