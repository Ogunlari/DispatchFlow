import Badge from "../../../components/ui/Badge.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";

export default function OrderStatusBadge({ status }) {
  return <Badge variant={STATUS_VARIANTS[status] || "neutral"}>{STATUS_LABELS[status] || status}</Badge>;
}
