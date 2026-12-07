import { useMemo, useState } from "react";
import Card from "../../../components/ui/Card.jsx";
import { formatCurrency } from "../../../utils/currency.js";

const buildPath = (points, key, width, height, max) => {
  if (!points.length) return "";
  const step = width / Math.max(points.length - 1, 1);
  return points
    .map((p, i) => {
      const x = i * step;
      const y = height - (Number(p[key] || 0) / max) * (height - 10) - 5;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
};

export default function RevenueChart({ data = [], range, onRangeChange }) {
  const [hover, setHover] = useState(null);
  const width = 560;
  const height = 180;

  const { max, totalPath, volumePath, points } = useMemo(() => {
    const safe = data.length ? data : [{ label: "—", value: 0, revenue: 0 }];
    const maxVal = Math.max(...safe.map((d) => Number(d.revenue) || 0), 1);
    return {
      max: maxVal,
      totalPath: buildPath(safe, "revenue", width, height, maxVal),
      volumePath: buildPath(safe, "value", width, height, Math.max(...safe.map((d) => d.value || 0), 1)),
      points: safe,
    };
  }, [data]);

  const active = hover ?? points[points.length - 1];
  const areaPath = totalPath
    ? `${totalPath} L ${width} ${height} L 0 ${height} Z`
    : "";

  return (
    <Card
      title="Revenue performance"
      actions={
        <select
          className="select chart-select"
          value={range}
          onChange={(e) => onRangeChange?.(e.target.value)}
          aria-label="Select range"
        >
          <option value="7d">7 days</option>
          <option value="30d">30 days</option>
        </select>
      }
    >
      <div className="chart-legend">
        <span className="legend-item"><span className="dot dot-primary" />Revenue</span>
        <span className="legend-item"><span className="dot dot-muted" />Deliveries</span>
      </div>
      <div className="revenue-chart">
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="revenue-svg">
          <defs>
            <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((p) => (
            <line
              key={p}
              x1="0"
              x2={width}
              y1={height * p}
              y2={height * p}
              stroke="#e2e8f0"
              strokeDasharray="4 4"
            />
          ))}
          {areaPath && <path d={areaPath} fill="url(#revFill)" />}
          {volumePath && (
            <path d={volumePath} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          )}
          {totalPath && <path d={totalPath} fill="none" stroke="#4f46e5" strokeWidth="3" />}
          {points.map((p, i) => {
            const step = width / Math.max(points.length - 1, 1);
            const x = i * step;
            const y = height - (Number(p.revenue || 0) / max) * (height - 10) - 5;
            return (
              <g key={p.label + i}>
                <circle cx={x} cy={y} r={hover === p ? 5 : 3} fill="#4f46e5" />
                <rect
                  x={x - step / 2}
                  y="0"
                  width={Math.max(step, 20)}
                  height={height}
                  fill="transparent"
                  onMouseEnter={() => setHover(p)}
                  onMouseLeave={() => setHover(null)}
                />
              </g>
            );
          })}
        </svg>
        <div className="chart-x">
          {points.map((p, i) => (
            <span key={p.label + i}>{p.label}</span>
          ))}
        </div>
      </div>
      {active && (
        <div className="chart-callout">
          <div className="chart-callout-label">{active.label}</div>
          <div className="chart-callout-value">{formatCurrency(active.revenue)}</div>
          <div className="chart-callout-sub">{active.value} delivered</div>
        </div>
      )}
    </Card>
  );
}
