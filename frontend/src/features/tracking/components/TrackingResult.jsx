import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import TrackingTimeline from "./TrackingTimeline.jsx";
import DeliveryTrackingMap from "./DeliveryTrackingMap.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDateTime } from "../../../utils/date.js";

export default function TrackingResult({ order }) {
  if (!order) return null;

  const rider = order.assignment?.rider;
  const hasLocation =
    rider?.currentLatitude != null &&
    rider?.currentLongitude != null &&
    rider?.locationUpdatedAt;
  const locationLive =
    hasLocation && Date.now() - new Date(rider.locationUpdatedAt).getTime() < 120000;

  return (
    <div className="stack">
      <Card>
        <div className="track-result">
          <div>
            <div className="track-ref">{order.reference}</div>
            <div className="muted">{order.customerName}</div>
            {order.externalReference && (
              <div className="cell-muted">
                {order.externalSource || "External"} ref: {order.externalReference}
              </div>
            )}
          </div>
          <Badge variant={STATUS_VARIANTS[order.status]}>
            {STATUS_LABELS[order.status] || order.status}
          </Badge>
        </div>

        <div className="divider" />

        <div className="detail-list">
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
          {order.business && (
            <div className="detail-item">
              <span className="detail-label">Business</span>
              <span className="detail-value">{order.business.name}</span>
            </div>
          )}
          {rider && (
            <div className="detail-item">
              <span className="detail-label">Rider</span>
              <span className="detail-value">
                {rider.user?.name}
                {rider.vehiclePlate ? ` · ${rider.vehiclePlate}` : ""}
              </span>
            </div>
          )}
        </div>
      </Card>

      <Card
        title="Live location"
        actions={
          hasLocation ? (
            <span className={`live-pill ${locationLive ? "" : "live-pill-muted"}`.trim()}>
              {locationLive && <span className="live-dot" />}
              {locationLive ? "Live" : "Last known"}
            </span>
          ) : null
        }
      >
        <DeliveryTrackingMap order={order} />
        <div className="tracking-map-meta">
          {hasLocation ? (
            <>
              <span>Last updated {formatDateTime(rider.locationUpdatedAt)}</span>
              {rider.locationAccuracy != null && (
                <span>Accuracy ±{Math.round(rider.locationAccuracy)} m</span>
              )}
            </>
          ) : order.assignment ? (
            <span>Rider {rider?.user?.name || ""} has not started sharing location yet.</span>
          ) : (
            <span>No rider assigned yet.</span>
          )}
        </div>
      </Card>

      <Card title="Tracking history">
        <TrackingTimeline events={order.events || []} />
      </Card>
    </div>
  );
}
