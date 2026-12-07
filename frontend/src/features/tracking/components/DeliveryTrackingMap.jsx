import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { geocodeAddress } from "../../../lib/geocode.js";

const DEFAULT_CENTER = [5.6037, -0.187];

const tooltipElement = (text) => {
  const el = document.createElement("div");
  el.textContent = text;
  return el;
};

export default function DeliveryTrackingMap({ order }) {
  const [destination, setDestination] = useState(null);
  const [geocoding, setGeocoding] = useState(false);
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const fittedRef = useRef("");

  const rider = order?.assignment?.rider;
  const riderLat = Number(rider?.currentLatitude);
  const riderLng = Number(rider?.currentLongitude);
  const hasRiderLocation =
    rider?.currentLatitude != null &&
    rider?.currentLongitude != null &&
    Number.isFinite(riderLat) &&
    Number.isFinite(riderLng);

  useEffect(() => {
    let cancelled = false;
    if (!order?.dropoffAddress) {
      setDestination(null);
      return () => {
        cancelled = true;
      };
    }

    setGeocoding(true);
    geocodeAddress(order.dropoffAddress)
      .then((location) => {
        if (!cancelled) setDestination(location);
      })
      .finally(() => {
        if (!cancelled) setGeocoding(false);
      });

    return () => {
      cancelled = true;
    };
  }, [order?.dropoffAddress]);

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
    const points = [];

    if (hasRiderLocation) {
      const icon = L.divIcon({
        className: "tracking-marker-wrap",
        html: '<div class="rider-marker"><span></span></div>',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
      const marker = L.marker([riderLat, riderLng], { icon, zIndexOffset: 500 })
        .addTo(layer)
        .bindTooltip(tooltipElement(`Rider: ${rider?.user?.name || "Assigned rider"}`), {
          direction: "top",
          offset: [0, -16],
          className: "delivery-tooltip",
        });
      marker.on("click", () => map.panTo([riderLat, riderLng]));
      points.push([riderLat, riderLng]);
    }

    if (destination) {
      const icon = L.divIcon({
        className: "tracking-marker-wrap",
        html: '<div class="destination-marker"><span></span></div>',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
      L.marker([destination.lat, destination.lng], { icon })
        .addTo(layer)
        .bindTooltip(tooltipElement(`Dropoff: ${order.dropoffAddress}`), {
          direction: "top",
          offset: [0, -14],
          className: "delivery-tooltip",
        });
      points.push([destination.lat, destination.lng]);
    }

    const fitKey = `${order?.id}:${hasRiderLocation ? "rider" : "no-rider"}:${destination ? `${destination.lat},${destination.lng}` : "no-destination"}`;
    if (points.length && fitKey !== fittedRef.current) {
      map.fitBounds(L.latLngBounds(points), { padding: [42, 42], maxZoom: 15 });
      fittedRef.current = fitKey;
    } else if (!points.length) {
      fittedRef.current = "";
      map.setView(DEFAULT_CENTER, 12);
    } else if (
      hasRiderLocation &&
      !map.getBounds().contains([riderLat, riderLng])
    ) {
      map.panTo([riderLat, riderLng]);
    }
  }, [destination, hasRiderLocation, order, rider?.user?.name, riderLat, riderLng]);

  return (
    <div className="tracking-map-wrap">
      <div ref={mapElRef} className="tracking-map" />
      {geocoding && <div className="map-overlay">Locating dropoff address…</div>}
      {!geocoding && !hasRiderLocation && (
        <div className="map-overlay">Waiting for rider to share location</div>
      )}
    </div>
  );
}
