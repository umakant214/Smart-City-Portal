export default function AdminNotifications() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Notifications & Alerts</h2><p>System-wide alerts and broadcast messages</p></div>
      <div className="grid-2">
        <div className="card">
          <div className="card-hd"><span className="card-title">System Alerts</span><span className="badge b-pending">8 urgent</span></div>
          {[
            ["var(--red)","8 complaints have breached SLA deadline","12 min ago"],
            ["var(--amber)","Electricity Dept performance below 75% threshold","1 hr ago"],
            ["var(--blue3)","New bulk registration: 14 citizens in Ward 12","3 hr ago"],
            ["var(--green)","Water Dept resolved 12 complaints today","5 hr ago"],
          ].map(([clr,txt,time],i) => (
            <div className="act-item" key={i}>
              <div className="act-dot" style={{ background: clr }} />
              <div><div className="act-text">{txt}</div><div className="act-time">{time}</div></div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Broadcast Message</span></div>
          <div className="form-group">
            <label className="form-label req">Target</label>
            <select className="form-input"><option>All Citizens</option><option>All Departments</option><option>Ward 7 Citizens</option></select>
          </div>
          <div className="form-group">
            <label className="form-label req">Message</label>
            <textarea className="form-input" rows={4} placeholder="Write broadcast message…" />
          </div>
          <button className="btn btn-primary" style={{ width: "100%" }}>Send Broadcast</button>
        </div>
      </div>
    </div>
  );
}
