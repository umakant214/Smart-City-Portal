export default function CitizenProfile() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>My Profile</h2><p>Manage your citizen account details</p></div>
      <div style={{ maxWidth: 600 }}>
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div className="user-av green" style={{ width: 60, height: 60, fontSize: 20, borderRadius: 16 }}>RK</div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color: "var(--g900)" }}>Rahul Kumar</div>
              <div style={{ fontSize: 13, color: "var(--g400)" }}>Ward 7, Block B · Citizen ID: CIT-7842</div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ marginLeft: "auto" }}>Edit Profile</button>
          </div>

          <div className="form-grid">
            <div className="form-group"><label className="form-label">First Name</label><input className="form-input" defaultValue="Rahul" /></div>
            <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" defaultValue="Kumar" /></div>
          </div>
          <div className="form-group"><label className="form-label">Mobile Number</label><input className="form-input" defaultValue="+91 98765 43210" /></div>
          <div className="form-group"><label className="form-label">Email Address</label><input type="email" className="form-input" defaultValue="rahul.kumar@email.com" /></div>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">Ward</label><select className="form-input"><option>Ward 7</option><option>Ward 1</option><option>Ward 3</option></select></div>
            <div className="form-group"><label className="form-label">Block</label><input className="form-input" defaultValue="Block B" /></div>
          </div>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  );
}
