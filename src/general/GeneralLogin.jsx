export default function GeneralLogin({ setPage, onNavigate }) {
  return (
    <div className="pub-page active">
      <div className="auth-wrap">
        <div className="auth-card">
          <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:"linear-gradient(90deg,var(--i2),var(--t2),var(--i3))",borderRadius:"var(--rxl) var(--rxl) 0 0"}} />
          <div className="auth-glow" />
          <div className="auth-logo">
            <div className="auth-logo-mark">
              <svg width="19" height="19" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11H3z"/></svg>
            </div>
            <div>
              <div style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:800,color:"var(--g900)"}}>Smart City Portal</div>
              <div style={{fontSize:11,color:"var(--g400)"}}>Citizen Login</div>
            </div>
          </div>
          <div className="auth-h">Welcome Back</div>
          <div className="auth-sub">Sign in to your citizen account</div>
          <div className="form-group"><label className="form-label">Mobile / Email</label><input className="form-input" placeholder="+91 98765 43210"/></div>
          <div className="form-group">
            <label className="form-label" style={{display:"flex",justifyContent:"space-between"}}>
              Password <span style={{color:"var(--i2)",fontWeight:700,cursor:"pointer",fontSize:11}}>Forgot?</span>
            </label>
            <input type="password" className="form-input" placeholder="••••••••"/>
          </div>
          <button className="sbtn" onClick={() => onNavigate("citizen")}>Sign In to Portal</button>
          <div className="auth-foot">No account? <button className="auth-foot-link" onClick={() => setPage("register")}>Register for free →</button></div>
        </div>
      </div>
    </div>
  );
}
