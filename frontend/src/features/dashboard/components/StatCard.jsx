export default function StatCard({ label, value, hint, accent, tone = "default" }) {
  return (
    <div className={`stat-card stat-card-${tone}`.trim()}>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      {accent && <span className={`stat-accent ${tone !== "default" ? `tone-${tone}` : ""}`.trim()}>{accent}</span>}
      {hint && <span className="stat-hint">{hint}</span>}
    </div>
  );
}
