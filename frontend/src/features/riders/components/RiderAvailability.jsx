import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function RiderAvailability({ isAvailable, onToggle, loading = false }) {
  return (
    <div className="row">
      <Badge variant={isAvailable ? "success" : "neutral"}>
        {isAvailable ? "Available for dispatch" : "Currently on delivery"}
      </Badge>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onToggle?.(!isAvailable)}
        disabled={loading}
      >
        {isAvailable ? "Set unavailable" : "Set available"}
      </Button>
    </div>
  );
}
