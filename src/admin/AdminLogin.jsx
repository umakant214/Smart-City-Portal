export default function AdminLogin({ navTo }) {
  return (
    <div className="panel active">
      <div className="auth-wrap" style={{ background: "transparent" }}>
        <div className="auth-card">
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,var(--red),var(--a1))", borderRadius: "var(--rxl) var(--rxl) 0 0" }} />
          <div className="auth-glow" />
          <div className="auth-logo">
            <div className="auth-logo-mark">
              <svg width="19" height="19" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 800, color: "var(--g900)" }}>Smart City Portal</div>
              <div style={{ fontSize: 11, color: "var(--g400)" }}>Administrator Login</div>
            </div>
          </div>
          <div className="auth-h">Admin Access</div>
          <div className="auth-sub">Sign in with administrator credentials</div>
          <div className="form-group"><label className="form-label">Admin ID / Email</label><input className="form-input" placeholder="admin@smartcity.gov.in" /></div>
          <div className="form-group"><label className="form-label">Password</label><input type="password" className="form-input" placeholder="••••••••" /></div>
          <button className="sbtn" style={{ background: "linear-gradient(135deg,var(--red),var(--a1))" }} onClick={() => navTo("p-dash", "Dashboard")}>Sign In as Administrator</button>
        </div>
      </div>
    </div>
  );
}
