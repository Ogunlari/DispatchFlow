import { Navigate } from "react-router-dom";
import RegisterForm from "../components/RegisterForm.jsx";
import { useAuth } from "../authHooks.js";
import { ROUTE_PATHS } from "../../../routes/routePaths.js";

export default function RegisterPage() {
  const { token } = useAuth();

  if (token) return <Navigate to={ROUTE_PATHS.dashboard} replace />;

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="sidebar-brand" style={{ padding: 0 }}>
          <div className="brand-mark">DF</div>
          <div>
            <div className="brand-name">DispatchFlow</div>
            <div className="brand-sub">Delivery ops</div>
          </div>
        </div>
        <div>
          <h1>Join the delivery network.</h1>
          <p>
            Create a customer or rider account and start moving. Dispatchers and admins are
            provisioned by your operations lead.
          </p>
        </div>
        <span style={{ color: "#a5b4fc", fontSize: 13 }}>
          One workspace for orders, riders and reconciliation.
        </span>
      </aside>
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Create your account</h2>
          <p className="muted">Get started in less than a minute.</p>
          <RegisterForm />
        </div>
      </section>
    </div>
  );
}
