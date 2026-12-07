import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { geocodeAddress } from "../../../lib/geocode.js";
import { formatDateTime } from "../../../utils/date.js";

const DEFAULT_CENTER = [5.6037, -0.187];

const tooltipElement = (text) => {
  const el = document.createElement("div");
  el.textContent = text;
  return el;
};

const STATUS_COLORS = {
  PENDING: "#d97706",
  ASSIGNED: "#0284c7",
  PICKED_UP: "#6366f1",
  IN_TRANSIT: "#4f46e5",
  DELIVERED: "#16a34a",
  CANCELLED: "#dc2626",
};

export default function LiveDeliveriesMap({ deliveries = [] }) {
  const [selectedId, setSelectedId] = useState(null);
  const [locations, setLocations] = useState({});
  const [geoState, setGeoState] = useState({ loading: false, resolved: 0 });
  const [zoomLevel, setZoomLevel] = useState(12);
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const fittedRef = useRef("");

  const targets = deliveries.filter(
    (d) => d.riderLat == null || d.riderLng == null
  );
  const addressKey = targets.map((d) => `${d.id}:${d.dropoffAddress}`).join("|");

  const mapped = useMemo(
    () =>
      deliveries
        .map((delivery) => {
          const hasRiderLocation =
            delivery.riderLat != null && delivery.riderLng != null;
          return {
            delivery,
            location: hasRiderLocation
              ? { lat: Number(delivery.riderLat), lng: Number(delivery.riderLng) }
              : locations[delivery.id],
          };
        })
        .filter((item) => item.location),
    [deliveries, locations]
  );

  const selected = useMemo(
    () => deliveries.find((d) => d.id === selectedId) || deliveries[0] || null,
    [deliveries, selectedId]
  );

  useEffect(() => {
    let cancelled = false;
    const missing = deliveries
      .filter((d) => d.riderLat == null || d.riderLng == null)
      .map((d) => ({ id: d.id, address: d.dropoffAddress }));

    setLocations((prev) => {
      const next = {};
      missing.forEach((target) => {
        if (prev[target.id]) next[target.id] = prev[target.id];
      });
      return next;
    });

    if (!missing.length) {
      setGeoState({ loading: false, resolved: 0, total: 0 });
      return () => {
        cancelled = true;
      };
    }

    setGeoState({ loading: true, resolved: 0, total: missing.length });
    let resolved = 0;

    missing.forEach(async (target) => {
      const location = await geocodeAddress(target.address);
      if (cancelled) return;
      resolved += 1;
      if (location) {
        setLocations((prev) => ({ ...prev, [target.id]: location }));
      }
      setGeoState({ loading: resolved < missing.length, resolved, total: missing.length });
    });

    return () => {
      cancelled = true;
    };
  }, [addressKey]);

  useEffect(() => {
    const map = L.map(mapElRef.current, {
      zoomControl: false,
      attributionControl: true,
    }).setView(DEFAULT_CENTER, 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);

    map.on("zoomend", () => setZoomLevel(map.getZoom()));

    mapRef.current = map;
    layerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.off();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      fittedRef.current = "";
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    mapped.forEach(({ delivery, location }) => {
      const active = selectedId === delivery.id;
      const hasRiderLocation = delivery.riderLat != null && delivery.riderLng != null;
      const color = STATUS_COLORS[delivery.status] || "#4f46e5";
      const icon = L.divIcon({
        className: "delivery-marker-wrap",
        html: `<div class="delivery-marker ${active ? "is-selected" : ""}" style="--marker-color: ${color}"><span></span></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([location.lat, location.lng], { icon, zIndexOffset: active ? 500 : 0 })
        .addTo(layer)
        .bindTooltip(
          tooltipElement(
            hasRiderLocation
              ? `Rider ${delivery.riderName} · ${delivery.reference}`
              : `${delivery.reference} · ${delivery.dropoffAddress}`
          ),
          {
            direction: "top",
            offset: [0, -14],
            className: "delivery-tooltip",
          }
        );

      marker.on("click", () => setSelectedId(delivery.id));
    });

    const boundsKey = mapped
      .map(({ delivery, location }) => `${delivery.id}:${location.lat}:${location.lng}`)
      .join("|");

    if (mapped.length && boundsKey !== fittedRef.current) {
      const bounds = L.latLngBounds(mapped.map(({ location }) => [location.lat, location.lng]));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
      fittedRef.current = boundsKey;
    } else if (!mapped.length) {
      fittedRef.current = "";
      map.setView(DEFAULT_CENTER, 12);
    }
  }, [mapped, selectedId]);

  const zoomBy = (delta) => {
    const map = mapRef.current;
    if (!map) return;
    if (delta > 0) map.zoomIn();
    else map.zoomOut();
  };

  return (
    <Card
      title="Live deliveries"
      actions={
        <div className="map-actions">
          <span className="live-pill">
            <span className="live-dot" />
            Live
          </span>
          <div className="map-zoom">
            <button type="button" className="icon-btn sm" onClick={() => zoomBy(-1)} aria-label="Zoom out">-</button>
            <span className="map-zoom-label">{zoomLevel}</span>
            <button type="button" className="icon-btn sm" onClick={() => zoomBy(1)} aria-label="Zoom in">+</button>
          </div>
        </div>
      }
    >
      <div className="live-map-wrap">
        <div ref={mapElRef} className="live-map" />
        {deliveries.length > 0 && mapped.length === 0 && !geoState.loading && (
          <div className="map-overlay">Could not locate delivery addresses</div>
        )}
        {geoState.loading && (
          <div className="map-overlay">
            Locating addresses… {geoState.resolved}/{geoState.total}
          </div>
        )}
      </div>

      {selected ? (
        <div className="map-detail">
          <div className="row-between">
            <div>
              <div className="cell-strong">{selected.reference}</div>
              <div className="cell-muted">{selected.customerName}</div>
            </div>
            <Badge variant={STATUS_VARIANTS[selected.status]}>{STATUS_LABELS[selected.status]}</Badge>
          </div>
          <div className="map-detail-grid">
            <div>
              <div className="detail-label">Rider</div>
              <div className="detail-value">{selected.riderName}</div>
            </div>
            <div>
              <div className="detail-label">Dropoff</div>
              <div className="detail-value">{selected.dropoffAddress}</div>
            </div>
            <div>
              <div className="detail-label">Last location</div>
              <div className="detail-value">
                {selected.riderLat != null && selected.locationUpdatedAt
                  ? formatDateTime(selected.locationUpdatedAt)
                  : "Awaiting rider GPS"}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="cell-muted" style={{ paddingTop: 10 }}>Active deliveries will appear on the map.</div>
      )}
    </Card>
  );
}
