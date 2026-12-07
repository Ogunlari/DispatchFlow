import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TrackingForm from "../components/TrackingForm.jsx";
import TrackingResult from "../components/TrackingResult.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import { trackingApi } from "../trackingApi.js";
import { getErrorMessage } from "../../../lib/axios.js";

export default function TrackOrderPage() {
  const { reference } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(reference));
  const [error, setError] = useState("");

  const track = useCallback(async (value, silent = false) => {
    if (!silent) {
      setLoading(true);
      setOrder(null);
      setError("");
    }

    try {
      const data = await trackingApi.track(value);
      setOrder(data);
      setError("");
    } catch (err) {
      if (!silent) setError(getErrorMessage(err));
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (reference) track(reference);
  }, [reference, track]);

  useEffect(() => {
    if (!reference) return undefined;
    const id = setInterval(() => track(reference, true), 15000);
    return () => clearInterval(id);
  }, [reference, track]);

  return (
    <div className="public-page">
      <div className="public-shell">
        <div className="public-brand">
          <div className="brand-mark">DF</div>
          <div>
            <div className="brand-name">DispatchFlow</div>
            <div className="brand-sub">Delivery tracking</div>
          </div>
        </div>

        <div className="public-hero">
          <h1>Where is my delivery?</h1>
          <p>Track any DispatchFlow order in real time using its reference number.</p>
        </div>

        <div className="card">
          <div className="card-body">
            <TrackingForm
              onSubmit={(value) => {
                if (value === reference) {
                  track(value);
                } else {
                  navigate(`/track/${encodeURIComponent(value)}`);
                }
              }}
              loading={loading}
              error={error}
              defaultValue={reference || ""}
            />
          </div>
        </div>

        {loading && <Loader label="Looking up your delivery..." />}
        {!loading && order && <TrackingResult order={order} />}
      </div>
    </div>
  );
}
