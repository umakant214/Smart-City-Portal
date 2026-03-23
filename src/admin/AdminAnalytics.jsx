export default function AdminAnalytics() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Reports & Analytics</h2><p>System-wide performance metrics</p></div>
      <div className="grid-2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Monthly Overview</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[["Total Complaints","3,204","▲ 12% vs last month"],["Resolved","2,748","▲ 85.8% resolution rate"],["Avg Resolution Time","4.2 days","▲ Improved 0.8d"],["Citizen Satisfaction","4.1/5","▲ Based on feedback"]].map(([lbl,val,trend]) => (
              <div key={lbl} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--g100)" }}>
                <div style={{ fontSize: 13, color: "var(--g600)", fontWeight: 600 }}>{lbl}</div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color: "var(--g900)" }}>{val}</div>
                  <div style={{ fontSize: 11, color: "var(--green)", fontWeight: 600 }}>{trend}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">By Department</span></div>
          {[["Water Supply","var(--blue)",92,842],["Sanitation","var(--green)",85,534],["Roads & Infra","var(--amber)",78,601],["Electricity","#7C3AED",70,480],["Street Lights","var(--red)",60,312]].map(([dept,clr,pct,total]) => (
            <div key={dept} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--g700)" }}>{dept}</span>
                <span style={{ fontSize: 11, color: "var(--g400)" }}>{total} complaints · {pct}%</span>
              </div>
              <div className="prog-track"><div className="prog-fill" style={{ width: `${pct}%`, background: clr }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
