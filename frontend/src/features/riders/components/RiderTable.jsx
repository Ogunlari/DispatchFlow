import { Link } from "react-router-dom";
import DataTable from "../../../components/ui/DataTable.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function RiderTable({ riders, loading, onToggle, onDelete, canDelete = false }) {
  const columns = [
    {
      key: "name",
      header: "Rider",
      render: (row) => (
        <Link to={`/riders/${row.id}`} className="cell-strong">
          {row.user?.name}
        </Link>
      ),
    },
    {
      key: "contact",
      header: "Contact",
      render: (row) => (
        <div>
          <div className="cell-strong">{row.user?.email}</div>
          <div className="cell-muted">{row.user?.phone || "No phone"}</div>
        </div>
      ),
    },
    {
      key: "vehicle",
      header: "Vehicle",
      render: (row) => (
        <div>
          <div>{row.vehicleType || "—"}</div>
          <div className="cell-muted">{row.vehiclePlate || "No plate"}</div>
        </div>
      ),
    },
    {
      key: "availability",
      header: "Availability",
      render: (row) => (
        <Badge variant={row.isAvailable ? "success" : "neutral"}>
          {row.isAvailable ? "Available" : "On delivery"}
        </Badge>
      ),
    },
    {
      key: "assignments",
      header: "Active",
      render: (row) => {
        const active = (row.assignments || []).filter((item) => !item.completedAt).length;
        return <span className="cell-strong">{active}</span>;
      },
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="table-actions">
          <Link to={`/riders/${row.id}`} className="btn btn-secondary btn-sm">
            View
          </Link>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onToggle?.(row)}
            disabled={row.isAvailable === false && (row.assignments || []).some((a) => !a.completedAt)}
          >
            {row.isAvailable ? "Set unavailable" : "Set available"}
          </Button>
          {canDelete && (
            <Button variant="danger" size="sm" onClick={() => onDelete?.(row)}>
              Delete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={riders}
      loading={loading}
      emptyTitle="No riders yet"
      emptyMessage="Add your first rider to start dispatching."
    />
  );
}
