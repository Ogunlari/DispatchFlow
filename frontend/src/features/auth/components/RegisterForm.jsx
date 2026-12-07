import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button.jsx";
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import { useAppDispatch } from "../../../app/hooks.js";
import { useAuth } from "../authHooks.js";
import { register } from "../authSlice.js";
import { ROUTE_PATHS } from "../../../routes/routePaths.js";

const roleOptions = [
  { value: "CUSTOMER", label: "Customer" },
  { value: "RIDER", label: "Rider" },
];

export default function RegisterForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "CUSTOMER",
  });

  const loading = status === "loading";

  const handleChange = (event) =>
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(register(form));
    if (register.fulfilled.match(result)) {
      navigate(ROUTE_PATHS.dashboard, { replace: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={error} />
      <Input
        label="Full name"
        name="name"
        placeholder="Jane Doe"
        value={form.name}
        onChange={handleChange}
        required
      />
      <Input
        label="Email address"
        name="email"
        type="email"
        placeholder="you@company.com"
        value={form.email}
        onChange={handleChange}
        required
      />
      <div className="form-grid">
        <Input
          label="Phone"
          name="phone"
          placeholder="+233..."
          value={form.phone}
          onChange={handleChange}
        />
        <Select label="Account type" name="role" value={form.role} onChange={handleChange} options={roleOptions} />
      </div>
      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="At least 6 characters"
        value={form.password}
        onChange={handleChange}
        autoComplete="new-password"
        required
      />
      <Button type="submit" size="lg" block disabled={loading}>
        {loading ? "Creating account..." : "Create account"}
      </Button>
      <p className="auth-switch">
        Already have an account? <Link to={ROUTE_PATHS.login}>Sign in</Link>
      </p>
    </form>
  );
}
