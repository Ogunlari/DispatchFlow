import { useState } from "react";
import Select from "../../../components/ui/Select.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import { formatCurrency } from "../../../utils/currency.js";

export default function AssignmentForm({ orders = [], riders = [], onSubmit, loading, error }) {
  const [orderId, setOrderId] = useState("");
  const [riderId, setRiderId] = useState("");

  const orderOptions = orders.map((order) => ({
    value: order.id,
    label: `${order.reference} · ${order.customerName} · ${formatCurrency(order.amount)}`,
  }));

  const riderOptions = riders.map((rider) => ({
    value: rider.id,
    label: `${rider.user?.name}${rider.vehicleType ? ` · ${rider.vehicleType}` : ""}`,
  }));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!orderId || !riderId) return;
    onSubmit?.({ orderId, riderId }).then?.(() => {
      setOrderId("");
      setRiderId("");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={error} />
      <div className="form-grid">
        <Select
          label="Pending order"
          value={orderId}
          onChange={(event) => setOrderId(event.target.value)}
          options={orderOptions}
          placeholder={orderOptions.length ? "Select an order" : "No pending orders"}
          disabled={!orderOptions.length}
        />
        <Select
          label="Available rider"
          value={riderId}
          onChange={(event) => setRiderId(event.target.value)}
          options={riderOptions}
          placeholder={riderOptions.length ? "Select a rider" : "No riders available"}
          disabled={!riderOptions.length}
        />
      </div>
      <div className="form-actions">
        <Button type="submit" disabled={loading || !orderId || !riderId}>
          {loading ? "Assigning..." : "Assign delivery"}
        </Button>
      </div>
    </form>
  );
}
