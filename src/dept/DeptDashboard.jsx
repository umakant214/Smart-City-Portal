export default function DeptDashboard({ navTo }) {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Department Dashboard</h2><p>Water Supply Department — March 2026</p></div>
      <div className="stat-grid four">
        {[
          ["sc-amber","var(--amber-bg)","var(--amber)","Assigned","66","neu","Total active"],
          ["sc-red","var(--red-bg)","var(--red)","Pending","8","dn","▼ 2 urgent"],
          ["sc-blue","var(--sky)","var(--blue)","In Progress","22","up","▲ Working"],
          ["sc-green","var(--green-bg)","var(--green)","Resolved (Month)","36","up","▲ 92% rate"],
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
          <div className="card-hd"><span className="card-title">Urgent Complaints</span><span className="card-action" onClick={() => navTo("dp-complaints","Assigned Complaints")}>View all →</span></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Issue</th><th>Location</th><th>SLA Left</th><th>Status</th></tr></thead><tbody>
            {[["#3204","No water supply","Ward 7 Block B","var(--red)","12 hrs","b-pending","Pending"],["#3201","Pipe leakage","Laxmi Nagar","var(--amber)","1 day","b-progress","In Progress"],["#3195","Contamination","Model Town","var(--green)","2 days","b-progress","In Progress"]].map(([id,issue,loc,clr,sla,bc,bs]) => (
              <tr key={id}><td><span className="cid">{id}</span></td><td>{issue}</td><td>{loc}</td><td style={{ color: clr, fontWeight: 700 }}>{sla}</td><td><span className={`badge ${bc}`}>{bs}</span></td></tr>
            ))}
          </tbody></table></div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">This Week</span></div>
          {[["var(--green)","Resolved #3198 — Civil Lines","1 hr ago"],["var(--blue3)","Updated #3201 to In Progress","3 hr ago"],["var(--amber)","3 new complaints assigned by Admin","5 hr ago"],["var(--red)","SLA breach warning on #3190","Yesterday"]].map(([clr,txt,time],i) => (
            <div className="act-item" key={i}><div className="act-dot" style={{ background: clr }} /><div><div className="act-text">{txt}</div><div className="act-time">{time}</div></div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
