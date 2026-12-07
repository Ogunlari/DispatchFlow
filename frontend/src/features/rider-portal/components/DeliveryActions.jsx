import Button from "../../../components/ui/Button.jsx";
import Badge from "../../../components/ui/Badge.jsx";

const NEXT = {
  ASSIGNED: { label: "Mark picked up", status: "PICKED_UP" },
  PICKED_UP: { label: "Start transit", status: "IN_TRANSIT" },
  IN_TRANSIT: { label: "Upload proof of delivery", proof: true },
};

const STATUS_MESSAGES = {
  PENDING: "Waiting for dispatch",
  ASSIGNED: "Head to the pickup location",
  PICKED_UP: "Package collected — start your trip",
  IN_TRANSIT: "On the way to the customer",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default function DeliveryActions({ status, onUpdate, onProof, loading }) {
  const next = NEXT[status];

  if (status === "DELIVERED") {
    return <Badge variant="success">Delivered</Badge>;
  }

  if (!next) {
    return <span className="cell-muted">{STATUS_MESSAGES[status] || "No action available"}</span>;
  }

  return (
    <div className="table-actions">
      <Button
        variant="primary"
        size="sm"
        onClick={() => (next.proof ? onProof?.() : onUpdate?.(next.status))}
        disabled={loading}
      >
        {loading ? "Updating..." : next.label}
      </Button>
    </div>
  );
}
