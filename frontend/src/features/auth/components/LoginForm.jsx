import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button.jsx";
import Input from "../../../components/ui/Input.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import { useAppDispatch } from "../../../app/hooks.js";
import { useAuth } from "../authHooks.js";
import { login } from "../authSlice.js";
import { ROUTE_PATHS } from "../../../routes/routePaths.js";

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const loading = status === "loading";
  const from = location.state?.from?.pathname || ROUTE_PATHS.dashboard;

  const handleChange = (event) =>
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(login(form));
    if (login.fulfilled.match(result)) {
      navigate(from, { replace: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stack" noValidate>
      <FormError error={error} />
      <Input
        label="Email address"
        name="email"
        type="email"
        placeholder="you@company.com"
        value={form.email}
        onChange={handleChange}
        autoComplete="email"
        required
      />
      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={handleChange}
        autoComplete="current-password"
        required
      />
      <Button type="submit" size="lg" block disabled={loading}>
        {loading ? "Signing in..." : "Sign in"}
      </Button>
      <p className="auth-switch">
        New to DispatchFlow? <Link to={ROUTE_PATHS.register}>Create an account</Link>
      </p>
      <div className="auth-demo">
        <strong>Demo accounts</strong>
        <br />
        Admin: admin@dispatchflow.com / admin123
        <br />
        Dispatcher: dispatcher@dispatchflow.com / dispatcher123
        <br />
        Rider: rider1@dispatchflow.com / rider123
      </div>
    </form>
  );
}
