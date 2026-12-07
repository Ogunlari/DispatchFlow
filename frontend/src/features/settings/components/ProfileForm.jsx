import { useState } from "react";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";
import FormError from "../../../components/shared/FormError.jsx";

export default function ProfileForm({ user, onSubmit, loading, error }) {
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const handleChange = (event) =>
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    });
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
        <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
      </div>
      <div className="form-actions">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save profile"}
        </Button>
      </div>
    </form>
  );
}
