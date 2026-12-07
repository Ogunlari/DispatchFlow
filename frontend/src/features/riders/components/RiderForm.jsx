import { useState } from "react";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormError from "../../../components/shared/FormError.jsx";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  phone: "",
  vehicleType: "",
  vehiclePlate: "",
};

export default function RiderForm({ onSubmit, loading = false, error, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (event) =>
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(form);
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={error} />
      <div className="form-grid">
        <Input label="Full name" name="name" value={form.name} onChange={handleChange} required />
        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Input
          label="Temporary password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="At least 6 characters"
          hint="Defaults to rider123 if left blank"
        />
        <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
        <Input
          label="Vehicle type"
          name="vehicleType"
          value={form.vehicleType}
          onChange={handleChange}
          placeholder="Motorbike, bicycle, van..."
        />
        <Input
          label="Vehicle plate"
          name="vehiclePlate"
          value={form.vehiclePlate}
          onChange={handleChange}
          placeholder="KDA-101A"
        />
      </div>
      <div className="form-actions">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add rider"}
        </Button>
      </div>
    </form>
  );
}
