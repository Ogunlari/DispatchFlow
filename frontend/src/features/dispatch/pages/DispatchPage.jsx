import { useEffect, useState } from "react";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import AssignmentForm from "../components/AssignmentForm.jsx";
import DispatchBoard from "../components/DispatchBoard.jsx";
import { dispatchApi } from "../dispatchApi.js";
import { ordersApi } from "../../orders/ordersApi.js";
import { ridersApi } from "../../riders/ridersApi.js";
import { getErrorMessage } from "../../../lib/axios.js";

export default function DispatchPage() {
  const [pendingOrders, setPendingOrders] = useState([]);
  const [riders, setRiders] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const loadAll = async () => {
    try {
      setLoading(true);
      setError("");
      const [ordersData, ridersData, assignmentsData] = await Promise.all([
        ordersApi.list({ status: "PENDING", limit: 100 }),
        ridersApi.list(),
        dispatchApi.list({ active: "true" }),
      ]);
      setPendingOrders(ordersData.items);
      setRiders(ridersData);
      setAssignments(assignmentsData);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAssign = async (values) => {
    try {
      setActionLoading(true);
      setError("");
      await dispatchApi.assign(values);
      await loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnassign = async (assignment) => {
    try {
      setActionLoading(true);
      setError("");
      await dispatchApi.unassign(assignment.id);
      await loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleComplete = async (assignment) => {
    try {
      setActionLoading(true);
      setError("");
      await dispatchApi.complete(assignment.id);
      await loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loader label="Loading dispatch board..." />;

  const availableRiders = riders.filter((rider) => rider.isAvailable);

  return (
    <>
      <PageHeader
        title="Dispatch board"
        subtitle="Match pending orders with available riders in real time."
      />

      <FormError error={error} />

      <Card title="Quick assign" className="mb-3">
        <AssignmentForm
          orders={pendingOrders}
          riders={availableRiders}
          onSubmit={handleAssign}
          loading={actionLoading}
        />
      </Card>

      <DispatchBoard
        assignments={assignments}
        pendingOrders={pendingOrders}
        onUnassign={handleUnassign}
        onComplete={handleComplete}
        busy={actionLoading}
      />
    </>
  );
}
