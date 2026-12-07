import { useState } from "react";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import TrackingForm from "../components/TrackingForm.jsx";
import TrackingResult from "../components/TrackingResult.jsx";
import { trackingApi } from "../trackingApi.js";
import { getErrorMessage } from "../../../lib/axios.js";

export default function TrackingPage() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (reference) => {
    try {
      setLoading(true);
      setError("");
      setOrder(null);
      const data = await trackingApi.track(reference);
      setOrder(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Track a delivery"
        subtitle="Enter an order reference to see its live delivery status."
      />

      <Card className="mb-3">
        <TrackingForm onSubmit={handleTrack} loading={loading} error={error} />
      </Card>

      {order && <TrackingResult order={order} />}
    </>
  );
}
