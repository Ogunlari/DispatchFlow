import { useState } from "react";
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import { PAYMENT_METHOD_OPTIONS } from "../../../lib/constants.js";

const emptyForm = {
  customerName: "",
  customerPhone: "",
  pickupAddress: "",
  dropoffAddress: "",
  amount: "",
  paymentMethod: "CASH",
  notes: "",
};

export default function OrderForm({
  initialValues,
  onSubmit,
  loading = false,
  error,
  submitLabel = "Create order",
  onCancel,
}) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValues });

  const handleChange = (event) =>
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({
      ...form,
      amount: Number(form.amount) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={error} />
      <div className="form-grid">
        <Input
          label="Customer name"
          name="customerName"
          value={form.customerName}
          onChange={handleChange}
          placeholder="Ama Mensah"
          required
        />
        <Input
          label="Customer phone"
          name="customerPhone"
          value={form.customerPhone}
          onChange={handleChange}
          placeholder="+233 55 000 0000"
          required
        />
        <Input
          label="Pickup address"
          name="pickupAddress"
          value={form.pickupAddress}
          onChange={handleChange}
          placeholder="12 Market Street"
          required
        />
        <Input
          label="Dropoff address"
          name="dropoffAddress"
          value={form.dropoffAddress}
          onChange={handleChange}
          placeholder="45 Independence Ave"
          required
        />
        <Input
          label="Delivery amount"
          name="amount"
          type="number"
          min="0"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
          placeholder="0.00"
        />
        <Select
          label="Payment method"
          name="paymentMethod"
          value={form.paymentMethod}
          onChange={handleChange}
          options={PAYMENT_METHOD_OPTIONS}
        />
        <div className="full">
          <label className="form-label" htmlFor="notes">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            className="textarea"
            value={form.notes}
            onChange={handleChange}
            placeholder="Delivery instructions, landmarks, etc."
          />
        </div>
      </div>
      <div className="form-actions">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
