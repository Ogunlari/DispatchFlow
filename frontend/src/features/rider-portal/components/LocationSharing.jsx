import { useEffect, useRef, useState } from "react";
import Button from "../../../components/ui/Button.jsx";
import { riderApi } from "../riderApi.js";
import { getErrorMessage } from "../../../lib/axios.js";
import { formatDateTime } from "../../../utils/date.js";

const SEND_INTERVAL = 10000;

export default function LocationSharing() {
  const [sharing, setSharing] = useState(false);
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState("");
  const watchIdRef = useRef(null);
  const lastSentRef = useRef(0);
  const sharingRef = useRef(false);

  const stopWatch = () => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }
    watchIdRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopWatch();
      if (sharingRef.current) {
        riderApi.stopSharingLocation().catch(() => {});
      }
    };
  }, []);

  const sendPosition = async (position) => {
    const now = Date.now();
    if (now - lastSentRef.current < SEND_INTERVAL) return;
    lastSentRef.current = now;

    try {
      const result = await riderApi.shareLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      });
      setCoords(result);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const start = () => {
    if (!navigator.geolocation) {
      setError("Location sharing is not supported by this browser.");
      return;
    }

    setError("");
    setSharing(true);
    sharingRef.current = true;
    lastSentRef.current = 0;

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => sendPosition(position),
      (geoError) => {
        const message =
          geoError.code === geoError.PERMISSION_DENIED
            ? "Location permission was denied. Allow location access and try again."
            : "Unable to read your current location.";
        setError(message);
        setSharing(false);
        sharingRef.current = false;
        stopWatch();
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
    );
  };

  const stop = async () => {
    stopWatch();
    setSharing(false);
    sharingRef.current = false;
    try {
      await riderApi.stopSharingLocation();
      setCoords(null);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="location-share">
      <div className="row-between">
        <div>
          <div className="cell-strong">Share live location</div>
          <div className="cell-muted">
            Customers and dispatchers see your position while you deliver.
          </div>
        </div>
        <Button
          variant={sharing ? "danger" : "primary"}
          size="sm"
          onClick={sharing ? stop : start}
        >
          {sharing ? "Stop sharing" : "Start sharing"}
        </Button>
      </div>

      <div className="location-meta">
        {sharing ? (
          <span className="live-pill">
            <span className="live-dot" />
            Sharing live
          </span>
        ) : (
          <span className="cell-muted">Location is not being shared.</span>
        )}
        {coords?.locationUpdatedAt && (
          <span className="cell-muted">Updated {formatDateTime(coords.locationUpdatedAt)}</span>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
    </div>
  );
}
