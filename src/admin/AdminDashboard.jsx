export default function AdminDashboard({ navTo }) {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>System Overview</h2><p>Real-time statistics and system activity</p></div>
      <div className="stat-grid" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>
        {[
          { cls: "sc-blue",   icon: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></>, bg: "var(--sky)",      stroke: "var(--blue)",   lbl: "Total Citizens",      val: "8,421", trend: "up", tText: "▲ 142 this month" },
          { cls: "sc-violet", icon: <path d="M3 9l9-7 9 7v11H3z"/>,                                                        bg: "var(--violet-bg)", stroke: "var(--violet)", lbl: "Departments",        val: "14",    trend: "neu",tText: "— No change" },
          { cls: "sc-amber",  icon: <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>,                    bg: "var(--amber-bg)",  stroke: "var(--amber)",  lbl: "Complaints Received", val: "3,204", trend: "up", tText: "▲ 87 this week" },
          { cls: "sc-green",  icon: <polyline points="20 6 9 17 4 12"/>,                                                    bg: "var(--green-bg)",  stroke: "var(--green)",  lbl: "Resolved",           val: "2,748", trend: "up", tText: "▲ 85.8% rate" },
          { cls: "sc-red",    icon: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></>,           bg: "var(--red-bg)",    stroke: "var(--red)",    lbl: "Pending",            val: "456",   trend: "dn", tText: "▼ 42 unassigned" },
        ].map((s, i) => (
          <div className={`stat-card ${s.cls}`} key={i}>
            <div className="stat-icon" style={{ background: s.bg }}>
              <svg width="19" height="19" fill="none" stroke={s.stroke} strokeWidth="2" viewBox="0 0 24 24">{s.icon}</svg>
            </div>
            <div className="stat-lbl">{s.lbl}</div>
            <div className="stat-val">{s.val}</div>
            <div className={`stat-trend ${s.trend}`}>{s.tText}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "linear-gradient(135deg,var(--navy2),var(--blue2))", borderRadius: 14, padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 3 }}>42 complaints need assignment</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)" }}>Unassigned complaints are waiting for department routing</div>
        </div>
        <button className="btn" style={{ background: "#fff", color: "var(--navy2)", fontSize: 13 }} onClick={() => navTo("p-assign", "Complaint Assignment")}>Assign Now →</button>
      </div>

      <div className="grid-2-1">
        <div className="card">
          <div className="card-hd"><span className="card-title">Weekly Complaint Trend</span><span className="card-action">Export</span></div>
          <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--gray-900)" }}>87 <span style={{ fontSize: 14, color: "var(--gray-400)", fontWeight: 400 }}>complaints this week</span></div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 52, margin: "12px 0 4px" }}>
            {[35, 55, 88, 70, 60, 25, 16].map((h, i) => (
              <div key={i} style={{ flex: 1, borderRadius: "3px 3px 0 0", background: [2, 6].includes(i) ? "var(--blue3)" : "var(--sky2)", height: `${h}%` }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--gray-300)" }}>
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => <span key={d}>{d}</span>)}
          </div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Dept Resolution Rates</span></div>
          {[["Water Supply",92,"var(--green)"],["Roads & Infra",78,"var(--amber)"],["Sanitation",85,"var(--green)"],["Electricity",70,"var(--amber)"],["Street Lights",60,"var(--red)"]].map(([lbl,pct,clr]) => (
            <div className="prog-item" key={lbl}>
              <span className="prog-label">{lbl}</span>
              <div className="prog-track"><div className="prog-fill" style={{ width: `${pct}%`, background: clr }} /></div>
              <span className="prog-val">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Recent Complaints</span><span className="card-action" onClick={() => navTo("p-complaints","Complaint Monitoring")}>View all →</span></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Category</th><th>Citizen</th><th>Status</th></tr></thead><tbody>
            {[["#3204","Water Supply","Rahul M.","b-pending","Pending"],["#3203","Roads","Priya K.","b-progress","In Progress"],["#3202","Sanitation","Amit S.","b-resolved","Resolved"],["#3201","Electricity","Neha R.","b-progress","In Progress"],["#3200","Street Light","Vijay T.","b-resolved","Resolved"]].map(([id,cat,cit,bc,bs]) => (
              <tr key={id}><td><span className="cid">{id}</span></td><td>{cat}</td><td>{cit}</td><td><span className={`badge ${bc}`}>{bs}</span></td></tr>
            ))}
          </tbody></table></div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">System Activity</span></div>
          {[["var(--green)","Complaint #3198 resolved by Water Dept","5 min ago"],["var(--blue3)","New complaint #3204 filed by Rahul M.","18 min ago"],["var(--amber)","Complaint #3190 escalated — SLA breached","1 hr ago"],["var(--violet)","New department Horticulture added","2 hr ago"],["var(--red)","Citizen spam_user_44 blocked by admin","3 hr ago"]].map(([clr,txt,time],i) => (
            <div className="act-item" key={i}><div className="act-dot" style={{ background: clr }} /><div><div className="act-text">{txt}</div><div className="act-time">{time}</div></div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
