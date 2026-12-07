import { useEffect, useMemo, useState } from "react";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import EmptyState from "../../../components/ui/EmptyState.jsx";
import DeliveryCard from "../components/DeliveryCard.jsx";
import ProofOfDelivery from "../components/ProofOfDelivery.jsx";
import { riderApi } from "../riderApi.js";
import { getErrorMessage } from "../../../lib/axios.js";

export default function RiderDashboard() {
  const [rider, setRider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [proofTarget, setProofTarget] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await riderApi.myDeliveries();
      setRider(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const assignments = rider?.assignments || [];
  const active = useMemo(
    () => assignments.filter((item) => !item.completedAt && item.order?.status !== "DELIVERED"),
    [assignments]
  );
  const completed = useMemo(
    () => assignments.filter((item) => item.completedAt || item.order?.status === "DELIVERED"),
    [assignments]
  );

  const handleUpdate = async (order, status, note) => {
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

  const handleProofSubmit = async ({ recipient, note }) => {
    if (!proofTarget) return;
    const combined = `Received by ${recipient}${note ? `. ${note}` : ""}`;
    await handleUpdate(proofTarget, "DELIVERED", combined);
    setProofTarget(null);
  };

  if (loading) return <Loader label="Loading your deliveries..." />;

  return (
    <>
      <PageHeader
        title="My deliveries"
        subtitle={`${active.length} active · ${completed.length} completed`}
      />

      <FormError error={error} />

      {active.length === 0 ? (
        <Card>
          <EmptyState
            title="No active deliveries"
            message="When dispatch assigns an order to you it will appear here."
          />
        </Card>
      ) : (
        <div className="grid-2">
          {active.map((assignment) => (
            <DeliveryCard
              key={assignment.id}
              assignment={assignment}
              loading={busy}
              onUpdate={(status) => handleUpdate(assignment.order, status)}
              onProof={() => setProofTarget(assignment.order)}
            />
          ))}
        </div>
      )}

      {completed.length > 0 && (
        <div className="mt-3">
          <h3 className="card-title mb-2">Recently completed</h3>
          <div className="grid-2">
            {completed.slice(0, 4).map((assignment) => (
              <DeliveryCard
                key={assignment.id}
                assignment={assignment}
                loading={busy}
                onUpdate={(status) => handleUpdate(assignment.order, status)}
                onProof={() => setProofTarget(assignment.order)}
              />
            ))}
          </div>
        </div>
      )}

      <ProofOfDelivery
        open={Boolean(proofTarget)}
        order={proofTarget}
        loading={busy}
        onSubmit={handleProofSubmit}
        onClose={() => setProofTarget(null)}
      />
    </>
  );
}
