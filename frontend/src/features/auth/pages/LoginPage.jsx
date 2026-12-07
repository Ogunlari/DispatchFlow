import { Navigate } from "react-router-dom";
import LoginForm from "../components/LoginForm.jsx";
import { useAuth } from "../authHooks.js";
import { ROUTE_PATHS } from "../../../routes/routePaths.js";

export default function LoginPage() {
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
          <h1>Move every delivery with confidence.</h1>
          <p>
            Plan routes, dispatch riders, track deliveries in real time and reconcile cash — all
            from a single responsive workspace.
          </p>
          <div className="auth-features mt-3">
            <div className="auth-feature">
              <span className="auth-feature-dot">1</span>
              Live dispatch board with rider availability
            </div>
            <div className="auth-feature">
              <span className="auth-feature-dot">2</span>
              Customer tracking timeline and proof of delivery
            </div>
            <div className="auth-feature">
              <span className="auth-feature-dot">3</span>
              Daily cash reconciliation with variance tracking
            </div>
          </div>
        </div>
        <span style={{ color: "#a5b4fc", fontSize: 13 }}>
          Secure operations for growing delivery teams.
        </span>
      </aside>
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Welcome back</h2>
          <p className="muted">Sign in to manage today&apos;s deliveries.</p>
          <LoginForm />
        </div>
      </section>
    </div>
  );
}
