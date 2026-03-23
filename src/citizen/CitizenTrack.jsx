export default function CitizenTrack() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Track Complaints</h2><p>Live progress and timeline for your filed complaints</p></div>
      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 14 }}>
        {/* Left – selector */}
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--gray-300)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>Select Complaint</div>
          {[
            ["#3204","b-pending", "No water supply",          "Ward 7, Block B · Today",  40, "var(--blue)" ],
            ["#3201","b-progress","Large pothole on road",    "MG Road · 2 days ago",      65, "var(--blue3)"],
            ["#3185","b-resolved","Street light not working", "Park Road · 7 Mar",        100, "var(--green)"],
          ].map(([id,bc,title,sub,pct,clr],i) => (
            <div key={id} style={{ border: i===0?"2px solid var(--blue)":"1px solid var(--gray-200)", background: i===0?"var(--sky)":"#fff", borderRadius: 12, padding: 14, marginBottom: 8, cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                <span className="cid">{id}</span>
                <span className={`badge ${bc}`}>{bc==="b-pending"?"Pending":bc==="b-progress"?"In Progress":"Resolved"}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--gray-900)" }}>{title}</div>
              <div style={{ fontSize: 11, color: "var(--gray-400)", marginTop: 3 }}>{sub}</div>
              <div style={{ marginTop: 8 }}>
                <div style={{ height: 4, background: "var(--gray-200)", borderRadius: 99 }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: clr, borderRadius: 99 }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right – detail */}
        <div>
          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
              <span className="cid">#3204</span>
              <span className="badge b-pending">Pending</span>
              <span style={{ fontSize: 10, fontWeight: 700, background: "var(--red-bg)", color: "var(--red)", padding: "2px 7px", borderRadius: 5 }}>High · SLA Today 9:30pm</span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--gray-900)", marginBottom: 5 }}>No water supply — Ward 7, Block B</div>
            <div style={{ fontSize: 13, color: "var(--gray-500)", lineHeight: 1.6, marginBottom: 14 }}>No water supply since last night in entire Block B. ~40 households affected.</div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid var(--gray-100)" }}>
              {[["Category","Water Supply"],["Department","Water Supply Dept"],["Filed On","15 Mar, 9:30am"],["SLA Deadline","Today 9:30pm"]].map(([lbl,val]) => (
                <div key={lbl}>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".07em", color: "var(--gray-400)", marginBottom: 3 }}>{lbl}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: lbl==="SLA Deadline"?"var(--red)":"inherit" }}>{val}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>Overall Progress</span><span style={{ color: "var(--blue)" }}>40% Complete</span>
            </div>
            <div style={{ height: 8, background: "var(--gray-100)", borderRadius: 99, overflow: "hidden", marginBottom: 8 }}>
              <div style={{ width: "40%", height: "100%", background: "linear-gradient(90deg,var(--blue2),var(--blue3))", borderRadius: 99 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--gray-300)" }}>
              {["Filed","Assigned","Review","In Progress","Resolved"].map(s=><span key={s}>{s}</span>)}
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-hd"><span className="card-title">Complaint Timeline</span></div>
              <div className="timeline">
                {[
                  {s:"done",  t:"Complaint Submitted", d:"Logged with ID #3204",          time:"📅 15 Mar, 9:30am"    },
                  {s:"done",  t:"Auto-Assigned",        d:"Routed to Water Supply Dept",   time:"📅 15 Mar, 9:31am"    },
                  {s:"active",t:"Under Review",          d:"Officer reviewed complaint",    time:"📅 15 Mar, 10:15am"   },
                  {s:"wait",  t:"Work in Progress",     d:"",                              time:"Est. today afternoon" },
                  {s:"wait",  t:"Resolved",             d:"",                              time:"—"                    },
                ].map((tl,i,arr) => (
                  <div className="tl-item" key={i}>
                    <div className="tl-left">
                      <div className={`tl-dot ${tl.s}`}>{tl.s==="done"?"✓":tl.s==="active"?"→":"○"}</div>
                      {i<arr.length-1&&<div className="tl-line"/>}
                    </div>
                    <div className="tl-body">
                      <div className="tl-title" style={tl.s==="wait"?{color:"var(--gray-400)"}:{}}>{tl.t}</div>
                      {tl.d&&<div className="tl-desc">{tl.d}</div>}
                      <div className="tl-time" style={tl.s==="wait"?{color:"var(--gray-300)"}:{}}>{tl.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-hd"><span className="card-title">Dept Message</span></div>
              <div style={{ background: "var(--sky)", border: "1px solid var(--sky2)", borderRadius: 10, padding: 13 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                  <div className="user-av amber" style={{ width: 24, height: 24, fontSize: 9, borderRadius: 7 }}>WS</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gray-800)" }}>Water Supply Dept</div>
                  <div style={{ fontSize: 10, color: "var(--gray-400)", marginLeft: "auto" }}>10:15am</div>
                </div>
                <p style={{ fontSize: 13, color: "var(--navy2)", lineHeight: 1.6, fontStyle: "italic" }}>"Team dispatched to your location. Supply will be restored by this evening. Apologies for the inconvenience."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
