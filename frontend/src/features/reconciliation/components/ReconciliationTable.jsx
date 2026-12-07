import DataTable from "../../../components/ui/DataTable.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDateTime } from "../../../utils/date.js";

export default function ReconciliationTable({ reconciliations, loading }) {
  const columns = [
    {
      key: "order",
      header: "Order",
      render: (row) => (
        <div>
          <div className="cell-strong">{row.assignment?.order?.reference || "—"}</div>
          <div className="cell-muted">{row.assignment?.order?.customerName || "—"}</div>
        </div>
      ),
    },
    {
      key: "rider",
      header: "Rider",
      render: (row) => row.assignment?.rider?.user?.name || "—",
    },
    {
      key: "cashCollected",
      header: "Collected",
      render: (row) => formatCurrency(row.cashCollected),
    },
    {
      key: "cashRemitted",
      header: "Remitted",
      render: (row) => formatCurrency(row.cashRemitted),
    },
    {
      key: "variance",
      header: "Variance",
      render: (row) => {
        const variance = Number(row.variance) || 0;
        return (
          <Badge variant={variance === 0 ? "success" : "danger"}>{formatCurrency(variance)}</Badge>
        );
      },
    },
    {
      key: "note",
      header: "Note",
      render: (row) => <span className="cell-muted">{row.note || "—"}</span>,
    },
    {
      key: "createdAt",
      header: "Settled",
      render: (row) => <span className="cell-muted">{formatDateTime(row.createdAt)}</span>,
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={reconciliations}
      loading={loading}
      emptyTitle="No reconciliations yet"
      emptyMessage="Settle a delivered order to start tracking cash."
    />
  );
}
