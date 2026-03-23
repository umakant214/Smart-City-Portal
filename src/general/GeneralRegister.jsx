export default function GeneralRegister({ setPage, onNavigate }) {
  return (
    <div className="pub-page active">
      <div className="auth-wrap" style={{padding:"32px 16px"}}>
        <div className="auth-card" style={{maxWidth:500}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:"linear-gradient(90deg,var(--i2),var(--t2),var(--i3))",borderRadius:"var(--rxl) var(--rxl) 0 0"}} />
          <div className="auth-glow" />
          <div className="auth-logo">
            <div className="auth-logo-mark">
              <svg width="19" height="19" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div>
              <div style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:800,color:"var(--g900)"}}>Smart City Portal</div>
              <div style={{fontSize:11,color:"var(--g400)"}}>Citizen Registration</div>
            </div>
          </div>
          <div className="auth-h">Create Your Account</div>
          <div className="auth-sub">Free forever — start filing complaints today</div>

          <div className="form-grid">
            <div className="form-group"><label className="form-label req">First Name</label><input className="form-input" placeholder="Rahul"/></div>
            <div className="form-group"><label className="form-label req">Last Name</label><input className="form-input" placeholder="Kumar"/></div>
          </div>
          <div className="form-group"><label className="form-label req">Mobile Number</label><input className="form-input" placeholder="+91 98765 43210"/></div>
          <div className="form-group"><label className="form-label req">Email Address</label><input type="email" className="form-input" placeholder="you@email.com"/></div>
          <div className="form-group"><label className="form-label req">Aadhaar Number</label><input className="form-input" placeholder="XXXX-XXXX-XXXX"/></div>
          <div className="form-grid">
            <div className="form-group"><label className="form-label req">Ward</label><select className="form-input" style={{cursor:"pointer"}}><option>Select Ward</option><option>Ward 1</option><option>Ward 7</option><option>Ward 12</option></select></div>
            <div className="form-group"><label className="form-label req">Block</label><input className="form-input" placeholder="Block B"/></div>
          </div>
          <div className="form-group"><label className="form-label req">Password</label><input type="password" className="form-input" placeholder="Min 8 characters"/></div>

          <div style={{display:"flex",gap:8,alignItems:"flex-start",marginBottom:16}}>
            <input type="checkbox" style={{marginTop:3,accentColor:"var(--i2)"}}/>
            <label style={{fontSize:12,color:"var(--g500)",lineHeight:1.5}}>
              I agree to the <span style={{color:"var(--i2)",cursor:"pointer",fontWeight:700}}>Terms of Service</span> and consent to data processing under the <span style={{color:"var(--i2)",cursor:"pointer",fontWeight:700}}>Privacy Policy</span>.
            </label>
          </div>
          <button className="sbtn" onClick={() => onNavigate("citizen")}>Create Citizen Account →</button>
          <div className="auth-foot">Already registered? <button className="auth-foot-link" onClick={() => setPage("login")}>Sign in →</button></div>
        </div>
      </div>
    </div>
  );
}
