export default function CitizenDashboard({ navTo }) {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>My Dashboard</h2><p>Overview of your submitted complaints</p></div>

      <div style={{ background: "linear-gradient(135deg,var(--navy2),var(--blue2))", borderRadius: 14, padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 3 }}>Have a civic issue to report?</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)" }}>File a complaint in under 2 minutes</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn" style={{ background: "#fff", color: "var(--navy2)" }} onClick={() => navTo("cp-file","File Complaint")}>+ File Complaint</button>
          <button className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.3)" }} onClick={() => navTo("cp-track","Track Complaints")}>Track Status</button>
        </div>
      </div>

      <div className="stat-grid four">
        {[
          ["sc-blue",  "var(--sky)",       "var(--blue)",  "Total Filed",  "7", "neu", "All time"       ],
          ["sc-amber", "var(--amber-bg)",  "var(--amber)", "Pending",      "1", "dn",  "Awaiting action"],
          ["sc-blue",  "var(--sky)",       "var(--blue)",  "In Progress",  "2", "up",  "Being worked on"],
          ["sc-green", "var(--green-bg)",  "var(--green)", "Resolved",     "4", "up",  "▲ 57% rate"    ],
        ].map(([cls,bg,stroke,lbl,val,tr,tt],i) => (
          <div className={`stat-card ${cls}`} key={i}>
            <div className="stat-icon" style={{ background: bg }}>
              <svg width="19" height="19" fill="none" stroke={stroke} strokeWidth="2" viewBox="0 0 24 24">
                {i===0&&<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>}
                {i===1&&<circle cx="12" cy="12" r="10"/>}
                {i===2&&<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>}
                {i===3&&<polyline points="20 6 9 17 4 12"/>}
              </svg>
            </div>
            <div className="stat-lbl">{lbl}</div>
            <div className="stat-val">{val}</div>
            <div className={`stat-trend ${tr}`}>{tt}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Recent Complaints</span><span className="card-action" onClick={() => navTo("cp-history","Complaint History")}>View all →</span></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Category</th><th>Location</th><th>Filed</th><th>Status</th></tr></thead><tbody>
            {[["#3204","Water Supply","Ward 7, Block B","Today","b-pending","Pending"],["#3201","Road Pothole","MG Road, Sec 4","2 days ago","b-progress","In Progress"],["#3185","Street Light","Park Road, Sec 2","Last week","b-resolved","Resolved"]].map(([id,cat,loc,filed,bc,bs]) => (
              <tr key={id}><td><span className="cid">{id}</span></td><td>{cat}</td><td>{loc}</td><td>{filed}</td><td><span className={`badge ${bc}`}>{bs}</span></td></tr>
            ))}
          </tbody></table></div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Latest Notifications</span><span className="card-action" onClick={() => navTo("cp-notifs","Notifications")}>View all →</span></div>
          {[["var(--green)","Complaint #3204 now In Progress","1 hr ago"],["var(--blue3)","Message from Water Dept on #3204","2 hr ago"],["var(--amber)","Maintenance notice for Ward 7","Yesterday"],["var(--green)","Complaint #3185 resolved ✓ — Rate experience","Last week"]].map(([clr,txt,time],i) => (
            <div className="act-item" key={i}><div className="act-dot" style={{ background: clr }} /><div><div className="act-text">{txt}</div><div className="act-time">{time}</div></div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
