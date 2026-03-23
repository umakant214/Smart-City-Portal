export default function DeptLogin({ navTo }) {
  return (
    <div className="panel active">
      <div className="auth-wrap" style={{ background: "transparent" }}>
        <div className="auth-card">
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,var(--amber),var(--a2))", borderRadius: "var(--rxl) var(--rxl) 0 0" }} />
          <div className="auth-glow" />
          <div className="auth-logo">
            <div className="auth-logo-mark" style={{ background: "linear-gradient(135deg,var(--amber),var(--a1))" }}>
              <svg width="19" height="19" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11H3z"/></svg>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 800, color: "var(--g900)" }}>Smart City Portal</div>
              <div style={{ fontSize: 11, color: "var(--g400)" }}>Department Login</div>
            </div>
          </div>
          <div className="auth-h">Department Access</div>
          <div className="auth-sub">Sign in with department credentials</div>
          <div className="form-group"><label className="form-label">Department ID</label><input className="form-input" placeholder="water.supply@smartcity.gov.in" /></div>
          <div className="form-group"><label className="form-label">Password</label><input type="password" className="form-input" placeholder="••••••••" /></div>
          <button className="sbtn" style={{ background: "linear-gradient(135deg,var(--amber),var(--a1))" }} onClick={() => navTo("dp-dash","Dashboard")}>Sign In</button>
        </div>
      </div>
    </div>
  );
}
