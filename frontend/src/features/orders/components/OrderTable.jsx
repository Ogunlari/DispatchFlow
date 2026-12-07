import { Link } from "react-router-dom";
import DataTable from "../../../components/ui/DataTable.jsx";
import Button from "../../../components/ui/Button.jsx";
import OrderStatusBadge from "./OrderStatusBadge.jsx";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDate } from "../../../utils/date.js";

export default function OrderTable({ orders, loading, onDelete }) {
  const columns = [
    {
      key: "reference",
      header: "Reference",
      render: (row) => (
        <Link to={`/orders/${row.id}`} className="cell-strong">
          {row.reference}
        </Link>
      ),
    },
    {
      key: "customer",
      header: "Customer",
      render: (row) => (
        <div>
          <div className="cell-strong">{row.customerName}</div>
          <div className="cell-muted">{row.customerPhone}</div>
        </div>
      ),
    },
    {
      key: "route",
      header: "Route",
      render: (row) => (
        <div style={{ maxWidth: 240 }}>
          <div className="cell-muted">From: {row.pickupAddress}</div>
          <div className="cell-muted">To: {row.dropoffAddress}</div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <OrderStatusBadge status={row.status} />,
    },
    {
      key: "amount",
      header: "Amount",
      render: (row) => formatCurrency(row.amount),
    },
    {
      key: "createdAt",
      header: "Created",
      render: (row) => <span className="cell-muted">{formatDate(row.createdAt)}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="table-actions">
          <Link to={`/orders/${row.id}`} className="btn btn-secondary btn-sm">
            View
          </Link>
          <Button variant="danger" size="sm" onClick={() => onDelete?.(row)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={orders}
      loading={loading}
      emptyTitle="No orders found"
      emptyMessage="Create an order or adjust your filters."
    />
  );
}
