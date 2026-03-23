export default function DeptResolve() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Resolution Management</h2><p>Update complaint status and upload proof</p></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 14 }}>
        <div>
          <div className="card">
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                  <span className="cid">#3204</span>
                  <span className="badge b-pending">Pending</span>
                  <span style={{ fontSize: 10, fontWeight: 700, background: "var(--red-bg)", color: "var(--red)", padding: "2px 7px", borderRadius: 5 }}>High · SLA 12hrs</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--gray-900)", marginBottom: 5 }}>No water supply — Ward 7, Block B</div>
                <div style={{ fontSize: 12, color: "var(--gray-400)" }}>Filed by Rahul Mehta · Today 9:30am · Water Supply Dept</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid var(--gray-100)" }}>
              {[["Category","Water Supply"],["Sub-category","No Supply"],["SLA Deadline","Today 9:30pm"]].map(([lbl,val]) => (
                <div key={lbl}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: "var(--gray-400)", marginBottom: 4 }}>{lbl}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: lbl === "SLA Deadline" ? "var(--red)" : "inherit" }}>{val}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--gray-50)", borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 13, color: "var(--gray-600)", lineHeight: 1.6 }}>
              No water supply since last night in entire Block B. ~40 households affected. Pipeline repair work nearby may be the cause.
            </div>

            <div className="map-mock" style={{ marginBottom: 16 }}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Ward 7, Block B — Location Map
            </div>

            <div className="form-group"><label className="form-label req">Update Status</label><select className="form-input"><option>Pending</option><option>In Progress</option><option>Resolved</option><option>Rejected</option></select></div>
            <div className="form-group"><label className="form-label req">Resolution Notes</label><textarea className="form-input" placeholder="Describe work done…" /></div>
            <div className="form-group">
              <label className="form-label">Upload Proof Photo</label>
              <div className="upload-zone">
                <div className="upload-icon"><svg width="19" height="19" fill="none" stroke="var(--blue)" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></div>
                <div className="upload-title">Click or drag</div>
                <div className="upload-sub">JPG, PNG · max 5MB</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary">Update Status</button>
              <button className="btn btn-ghost">Save Draft</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-hd"><span className="card-title">Complaint Timeline</span></div>
          <div className="timeline">
            {[
              { state:"done",   title:"Complaint Filed",    desc:"Rahul filed via citizen portal",      time:"Today 9:30am"    },
              { state:"done",   title:"Auto-Assigned",      desc:"Routed to Water Supply Dept",         time:"Today 9:31am"    },
              { state:"active", title:"Under Review",       desc:"Officer reviewing complaint",         time:"Today 10:00am"   },
              { state:"wait",   title:"Work in Progress",   desc:"",                                    time:"Est. today afternoon" },
              { state:"wait",   title:"Resolved",           desc:"",                                    time:"—"               },
            ].map((tl,i,arr) => (
              <div className="tl-item" key={i}>
                <div className="tl-left">
                  <div className={`tl-dot ${tl.state}`}>{tl.state==="done"?"✓":tl.state==="active"?"→":"○"}</div>
                  {i<arr.length-1&&<div className="tl-line"/>}
                </div>
                <div className="tl-body">
                  <div className="tl-title" style={tl.state==="wait"?{color:"var(--gray-400)"}:{}}>{tl.title}</div>
                  {tl.desc&&<div className="tl-desc">{tl.desc}</div>}
                  <div className="tl-time" style={tl.state==="wait"?{color:"var(--gray-300)"}:{}}>{tl.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
