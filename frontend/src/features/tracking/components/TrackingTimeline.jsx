import { STATUS_LABELS } from "../../../lib/constants.js";
import { formatDateTime } from "../../../utils/date.js";

export default function TrackingTimeline({ events = [] }) {
  if (!events.length) {
    return <p className="muted">No tracking events yet.</p>;
  }

  return (
    <ul className="timeline">
      {[...events].reverse().map((event) => (
        <li className="timeline-item" key={event.id}>
          <span className="timeline-dot" />
          <div className="timeline-title">{STATUS_LABELS[event.status] || event.status}</div>
          {event.note && <div className="timeline-meta">{event.note}</div>}
          <div className="timeline-meta">{formatDateTime(event.createdAt)}</div>
        </li>
      ))}
    </ul>
  );
}
