import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import StatCard from "../components/StatCard.jsx";
import RevenueChart from "../components/RevenueChart.jsx";
import StatusOverview from "../components/StatusOverview.jsx";
import LiveDeliveriesMap from "../components/LiveDeliveriesMap.jsx";
import RecentOrders from "../components/RecentOrders.jsx";
import RiderActivity from "../components/RiderActivity.jsx";
import { dashboardApi } from "../dashboardApi.js";
import { getErrorMessage } from "../../../lib/axios.js";
import { STATUS_LABELS, STATUS_VARIANTS } from "../../../lib/constants.js";
import { formatCurrency } from "../../../utils/currency.js";
import { useAuth } from "../../auth/authHooks.js";

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [range, setRange] = useState("7d");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    async (silent = false) => {
      try {
        if (silent) setRefreshing(true);
        else setLoading(true);
        const result = await dashboardApi.getStats({ range });
        setData(result);
        setError("");
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [range]
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const id = setInterval(() => load(true), 15000);
    return () => clearInterval(id);
  }, [load]);

  if (loading && !data) return <Loader label="Loading dashboard..." />;
  if (error && !data) return <FormError error={error} />;
  if (!data) return null;

  const { stats, statusBreakdown, recentOrders, riderActivity, deliverySeries, activeDeliveries } = data;
  const canManage = ["ADMIN", "DISPATCHER"].includes(user?.role);
  const completionHint = stats.totalOrders ? `${stats.completionRate}% completion rate` : "No orders yet";

  return (
    <>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] || "there"}`}
        subtitle="Live overview of orders, riders and delivery performance."
        actions={
          <div className="row">
            {refreshing && <span className="cell-muted">Refreshing…</span>}
            <button type="button" className="btn btn-secondary btn-md" onClick={() => load(true)}>
              Refresh
            </button>
            {canManage && (
              <>
                <Link to="/orders/new" className="btn btn-secondary btn-md">
                  New order
                </Link>
                <Link to="/dispatch" className="btn btn-primary btn-md">
                  Open dispatch
                </Link>
              </>
            )}
          </div>
        }
      />

      {error && <FormError error={error} />}

      <div className="stat-grid">
        <StatCard label="Active deliveries" value={stats.active} hint={`${stats.pending} pending`} tone="primary" />
        <StatCard label="Delivered" value={stats.delivered} hint={completionHint} tone="success" />
        <StatCard
          label="Avg delivery time"
          value={stats.avgDeliveryMinutes ? `${stats.avgDeliveryMinutes} min` : "—"}
          hint="Assignment to completion"
        />
        <StatCard
          label="Revenue (range)"
          value={formatCurrency(stats.revenueInRange)}
          hint={`All time ${formatCurrency(stats.revenue)}`}
          tone="info"
        />
        <StatCard
          label="Riders online"
          value={`${stats.availableRiders} / ${stats.totalRiders}`}
          hint="Available for dispatch"
          accent={stats.totalRiders ? `${Math.round((stats.availableRiders / stats.totalRiders) * 100)}% available` : null}
        />
        <StatCard
          label="On-time rate"
          value={`${stats.onTimeRate}%`}
          hint={`${stats.cancelled} cancelled`}
        />
      </div>

      <div className="dashboard-grid">
        <RevenueChart data={deliverySeries} range={range} onRangeChange={setRange} />
        <StatusOverview
          breakdown={statusBreakdown}
          total={stats.totalOrders}
          onSelect={(status) => navigate(`/orders?status=${encodeURIComponent(status)}`)}
        />
      </div>

      <div className="dashboard-grid">
        <LiveDeliveriesMap deliveries={activeDeliveries} />
        <Card title="Live delivery feed" flush>
          <div className="simple-list">
            {(!activeDeliveries || activeDeliveries.length === 0) && (
              <div className="simple-row">
                <span className="cell-muted">No active deliveries right now.</span>
              </div>
            )}
            {(activeDeliveries || []).slice(0, 6).map((d) => (
              <Link to={`/orders/${d.id}`} className="simple-row simple-row-link" key={d.id}>
                <div className="grow">
                  <div className="simple-title">{d.reference}</div>
                  <div className="simple-sub">{d.riderName} · {d.dropoffAddress}</div>
                </div>
                <Badge variant={STATUS_VARIANTS[d.status]}>{STATUS_LABELS[d.status] || d.status}</Badge>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <div className="dashboard-grid equal">
        <RecentOrders orders={recentOrders} />
        <RiderActivity items={riderActivity} />
      </div>
    </>
  );
}
