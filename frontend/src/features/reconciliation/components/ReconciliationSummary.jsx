import StatCard from "../../dashboard/components/StatCard.jsx";
import { formatCurrency } from "../../../utils/currency.js";

export default function ReconciliationSummary({ summary }) {
  if (!summary) return null;

  const variance = Number(summary.variance) || 0;

  return (
    <div className="stat-grid">
      <StatCard label="Reconciled" value={summary.total} hint="Completed settlements" />
      <StatCard label="Unreconciled" value={summary.unreconciled} hint="Delivered, awaiting cash" />
      <StatCard label="Cash collected" value={formatCurrency(summary.cashCollected)} hint="All time" />
      <StatCard label="Cash remitted" value={formatCurrency(summary.cashRemitted)} hint="All time" />
      <StatCard
        label="Variance"
        value={formatCurrency(variance)}
        hint={variance === 0 ? "Fully balanced" : "Collected minus remitted"}
        accent={variance === 0 ? "Balanced" : undefined}
      />
    </div>
  );
}
