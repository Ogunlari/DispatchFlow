import { useState } from "react";
import Select from "../../../components/ui/Select.jsx";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import { formatCurrency } from "../../../utils/currency.js";

const emptyForm = {
  assignmentId: "",
  cashCollected: "",
  cashRemitted: "",
  note: "",
};

export default function ReconciliationForm({ orders = [], onSubmit, loading, error }) {
  const [form, setForm] = useState(emptyForm);

  const options = orders
    .filter((order) => order.assignment)
    .map((order) => ({
      value: order.assignment.id,
      label: `${order.reference} · ${order.assignment.rider?.user?.name || "Rider"} · ${formatCurrency(
        order.amount
      )}`,
    }));

  const handleChange = (event) =>
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.assignmentId) return;
    const saved = await onSubmit?.({
      assignmentId: form.assignmentId,
      cashCollected: Number(form.cashCollected) || 0,
      cashRemitted: Number(form.cashRemitted) || 0,
      note: form.note,
    });
    if (saved) setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={error} />
      <div className="form-grid">
        <Select
          label="Delivered order"
          name="assignmentId"
          value={form.assignmentId}
          onChange={handleChange}
          options={options}
          placeholder={options.length ? "Select a delivered order" : "No delivered orders"}
          disabled={!options.length}
        />
        <Input
          label="Cash collected"
          name="cashCollected"
          type="number"
          min="0"
          step="0.01"
          value={form.cashCollected}
          onChange={handleChange}
          placeholder="0.00"
        />
        <Input
          label="Cash remitted"
          name="cashRemitted"
          type="number"
          min="0"
          step="0.01"
          value={form.cashRemitted}
          onChange={handleChange}
          placeholder="0.00"
        />
        <Input
          label="Note"
          name="note"
          value={form.note}
          onChange={handleChange}
          placeholder="Shortage, overage or remarks"
        />
      </div>
      <div className="form-actions">
        <Button type="submit" disabled={loading || !form.assignmentId}>
          {loading ? "Saving..." : "Save reconciliation"}
        </Button>
      </div>
    </form>
  );
}
