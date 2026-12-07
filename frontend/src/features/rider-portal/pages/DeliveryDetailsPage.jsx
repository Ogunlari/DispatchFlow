import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import DeliveryActions from "../components/DeliveryActions.jsx";
import LocationSharing from "../components/LocationSharing.jsx";
import ProofOfDelivery from "../components/ProofOfDelivery.jsx";
import { riderApi } from "../riderApi.js";
import { getErrorMessage } from "../../../lib/axios.js";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatCurrency } from "../../../utils/currency.js";
import { formatDateTime } from "../../../utils/date.js";

export default function DeliveryDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [proofOpen, setProofOpen] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await riderApi.getDelivery(id);
      setOrder(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleUpdate = async (status, note) => {
    try {
      setBusy(true);
      setError("");
      await riderApi.updateStatus(order.id, status, note);
      await load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleProof = async ({ recipient, note }) => {
    await handleUpdate("DELIVERED", `Received by ${recipient}${note ? `. ${note}` : ""}`);
    setProofOpen(false);
  };

  if (loading) return <Loader label="Loading delivery..." />;
  if (error) return <FormError error={error} />;
  if (!order) return null;

  return (
    <>
      <PageHeader
        title={order.reference}
        subtitle={`${order.customerName} · ${order.customerPhone}`}
        actions={
          <Link to="/rider" className="btn btn-secondary btn-md">
            Back to deliveries
          </Link>
        }
      />

      <div className="grid-2" style={{ alignItems: "start" }}>
        <Card title="Delivery details">
          <div className="detail-list">
            <div className="detail-item">
              <span className="detail-label">Status</span>
              <span className="detail-value">
                <Badge variant={STATUS_VARIANTS[order.status]}>{STATUS_LABELS[order.status]}</Badge>
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Amount</span>
              <span className="detail-value">{formatCurrency(order.amount)}</span>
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
              <span className="detail-label">Payment</span>
              <span className="detail-value">{order.paymentMethod}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Created</span>
              <span className="detail-value">{formatDateTime(order.createdAt)}</span>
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
          <div className="divider" />
          <DeliveryActions
            status={order.status}
            loading={busy}
            onUpdate={(status) => handleUpdate(status)}
            onProof={() => setProofOpen(true)}
          />
          {["ASSIGNED", "PICKED_UP", "IN_TRANSIT"].includes(order.status) && (
            <>
              <div className="divider" />
              <LocationSharing />
            </>
          )}
        </Card>

        <Card title="Delivery timeline">
          {(order.events || []).length === 0 ? (
            <p className="muted">No events yet.</p>
          ) : (
            <ul className="timeline">
              {order.events.map((event) => (
                <li className="timeline-item" key={event.id}>
                  <span className="timeline-dot" />
                  <div className="timeline-title">{STATUS_LABELS[event.status] || event.status}</div>
                  {event.note && <div className="timeline-meta">{event.note}</div>}
                  <div className="timeline-meta">{formatDateTime(event.createdAt)}</div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <ProofOfDelivery
        open={proofOpen}
        order={order}
        loading={busy}
        onSubmit={handleProof}
        onClose={() => setProofOpen(false)}
      />
    </>
  );
}
