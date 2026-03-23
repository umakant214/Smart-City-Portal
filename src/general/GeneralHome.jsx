import { HomeIcon } from "../shared/TopBar";

const Arrow = () => (
  <div className="svc-arrow">
    <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
    </svg>
  </div>
);

export default function GeneralHome({ setPage }) {
  return (
    <div className="pub-page active">
      {/* Hero */}
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-blob b1" /><div className="hero-blob b2" /><div className="hero-blob b3" />
        <div className="hero-grid" />
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow"><span className="hero-eyebrow-dot" /> Municipal Corporation · Smart City Initiative 2026</div>
            <h1 className="hero-h1">Your City.<br/><span className="hl">Your Voice.</span><br/>We <span className="hl2">Act Fast.</span></h1>
            <p className="hero-sub">File civic complaints in minutes. Track resolution in real time. Communicate directly with city departments — all from one unified platform.</p>
            <div className="hero-btns">
              <button className="hbtn-primary" onClick={() => setPage("register")}>🚀 Register &amp; File Now</button>
              <button className="hbtn-ghost"   onClick={() => setPage("guidelines")}>How It Works →</button>
            </div>
            <div className="trust-bar">
              <div className="trust-avs">
                {[["#6D28D9","RK"],["#0891B2","PK"],["#059669","AM"],["#D97706","NR"],["#DC2626","VT"]].map(([bg,lbl]) => (
                  <div key={lbl} className="tav" style={{ background: bg }}>{lbl}</div>
                ))}
              </div>
              <div className="trust-text">Joined by <strong>8,400+</strong> citizens in Smart City</div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-glass">
              <div className="hg-label">Live Platform Statistics</div>
              <div className="hg-stats">
                {[["8,421","Citizens"],["3,204","Complaints Filed"],["2,748","✓ Resolved","#4ADE80"],["4.2d","Avg Time","#FCD34D"]].map(([val,lbl,clr]) => (
                  <div className="hg-stat" key={lbl}><div className="hg-val" style={clr?{color:clr}:{}}>{val}</div><div className="hg-lbl">{lbl}</div></div>
                ))}
              </div>
            </div>
            <div className="hero-chat-preview">
              <div className="hcp-title">Live Activity</div>
              <div className="hcp-msg"><div className="hcp-av" style={{background:"#6D28D9"}}>RK</div><div className="hcp-bubble">Water supply issue filed — Ward 7, Block B</div></div>
              <div className="hcp-msg" style={{flexDirection:"row-reverse"}}><div className="hcp-av" style={{background:"#0891B2"}}>WD</div><div className="hcp-bubble mine">Team dispatched. Est. resolution: 2 hours ✓</div></div>
              <div className="hcp-msg"><div className="hcp-av" style={{background:"#059669"}}>AD</div><div className="hcp-bubble">Pothole on MG Road reported by Priya K.</div></div>
              <div className="hcp-status"><span>●</span> 312 complaints being resolved right now</div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="ticker-strip">
        <div className="ticker-inner">
          {[...Array(2)].flatMap((_,ri) =>
            ["12 complaints resolved today","Water supply restored in Ward 7","Maintenance scheduled: 17 Mar, Ward 5–7","142 new citizens registered this week","Average resolution improved to 4.2 days"].flatMap((txt,i) => [
              <div className="ticker-item" key={`${ri}-${i}`}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>{txt}</div>,
              <div className="ticker-sep" key={`sep-${ri}-${i}`}>·</div>,
            ])
          )}
        </div>
      </div>

      {/* Stats strip */}
      <div className="stat-strip">
        <div className="stat-strip-inner">
          {[["c1","8,421","Registered Citizens","▲ +142 this month"],["c2","3,204","Complaints Filed","▲ +87 this week"],["c3","2,748","Complaints Resolved","▲ 85.8% success rate"],["c4","4.2d","Avg Resolution Time","▲ Improved 0.8d"]].map(([cls,num,lbl,trend]) => (
            <div className="ss-item" key={lbl}><div className={`ss-num ${cls}`}>{num}</div><div className="ss-lbl">{lbl}</div><div className="ss-trend">{trend}</div></div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="sec-wrap" style={{background:"#fff"}}>
        <div className="sec-inner">
          <div className="sec-header">
            <div>
              <div className="sec-eyebrow">Services</div>
              <h2 className="sec-title">What can you <em>report?</em></h2>
              <p className="sec-sub" style={{margin:0}}>Six categories of civic complaints handled by dedicated departments with SLA tracking.</p>
            </div>
            <button style={{padding:"10px 20px",background:"linear-gradient(135deg,var(--i2),var(--t2))",color:"#fff",border:"none",borderRadius:9,fontSize:13,fontWeight:700,cursor:"pointer"}} onClick={() => setPage("register")}>File a Complaint →</button>
          </div>
          <div className="svc-grid-new">
            {[["svc-water","842 complaints","Water Supply","Leakage, no supply, contamination, low pressure"],["svc-elec","480 complaints","Electricity","Power cuts, meter issues, streetlight faults"],["svc-road","601 complaints","Roads & Potholes","Potholes, broken roads, footpath damage"],["svc-san","534 complaints","Sanitation","Garbage, blocked drains, cleanliness"],["svc-light","312 complaints","Street Lights","Non-functional lights, wiring hazards"],["svc-other","435 complaints","Other Services","Parks, stray animals, encroachments, noise"]].map(([cls,badge,title,desc]) => (
              <div className={`svc-card-new ${cls}`} key={title} onClick={() => setPage("register")}>
                <div className="svc-gradient" /><Arrow />
                <div className="svc-content"><div className="svc-badge">{badge}</div><div className="svc-title">{title}</div><div className="svc-desc">{desc}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="process-bg">
        <div className="process-inner">
          <div className="process-title">Simple 4-step process</div>
          <div className="process-sub">From registration to resolution — we make it effortless.</div>
          <div className="process-steps">
            <div className="process-connector" />
            {[["👤","Register","Create a free citizen account with Aadhaar and mobile verification in 60 seconds."],["📝","File Complaint","Select category, pin location on map, add photos and description — submit in minutes."],["📡","Track Progress","Real-time SMS and portal updates at every stage from filing to resolution."],["⭐","Give Feedback","Rate resolution quality and help improve services for your entire community."]].map(([icon,title,desc]) => (
              <div className="process-step" key={title}><div className="ps-circle"><span className="ps-icon">{icon}</span></div><div className="ps-title">{title}</div><div className="ps-desc">{desc}</div></div>
            ))}
          </div>
        </div>
      </div>

      {/* Notices */}
      <div className="sec-wrap" style={{background:"var(--g50)"}}>
        <div className="sec-inner">
          <div className="sec-header">
            <div><div className="sec-eyebrow">📢 Announcements</div><h2 className="sec-title">Latest <em>Notices</em></h2></div>
            <button onClick={() => setPage("notices")} style={{padding:"9px 18px",background:"transparent",border:"1.5px solid var(--g200)",color:"var(--g600)",borderRadius:9,fontSize:13,fontWeight:700,cursor:"pointer"}}>View All →</button>
          </div>
          <div className="notices-layout">
            <div className="notice-featured">
              <div className="nf-tag">🔴 Urgent Notice</div>
              <div className="nf-title">Water Supply Interruption — Wards 5, 6, 7</div>
              <div className="nf-body">Scheduled pipeline maintenance on <strong style={{color:"#fff"}}>17 March 2026 from 10am–2pm</strong>. All residents in Wards 5, 6, and 7 should store adequate water. Emergency tankers will be deployed at key points.</div>
              <div className="nf-date">14 Mar 2026 · Municipal Water Dept</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {[["info","Information","New Portal Features Live","Photo upload (5 images), GPS location, real-time SMS tracking now available for all citizens.","10 Mar 2026 · IT Cell"],["update","Update","Roads Drive Completed — Wards 3–8","142 reported potholes patched as part of the March 2026 monthly civic improvement drive.","8 Mar 2026 · Roads Dept"],["warn","Maintenance","Portal Downtime — 20 March, 12am–3am","Scheduled server maintenance. Complaint submission unavailable temporarily.","13 Mar 2026 · IT Cell"]].map(([cls,tag,title,body,date]) => (
                <div className="notice-small" key={title}><div className={`ns-tag ${cls}`}>{tag}</div><div className="ns-title">{title}</div><div className="ns-body">{body}</div><div className="ns-date">{date}</div></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="testi-strip" style={{background:"var(--g50)"}}>
        <div className="testi-inner">
          <div style={{textAlign:"center"}}><div className="sec-eyebrow" style={{margin:"0 auto 14px"}}>⭐ Citizen Reviews</div><h2 className="sec-title" style={{textAlign:"center"}}>Loved by <em>citizens</em></h2></div>
          <div className="testi-grid">
            {[[5,"My water complaint was resolved in under 2 days. The real-time tracking made all the difference — I knew exactly what was happening.","RK","linear-gradient(135deg,#6D28D9,#0891B2)","Rahul Kumar","Resident, Ward 7"],[5,"Filing a complaint used to take hours at the municipal office. Now I do it in 3 minutes from my phone. This is exactly what our city needed.","PK","linear-gradient(135deg,#0E6B8A,#059669)","Priya Kapoor","Teacher, Ward 3"],[4,"The photo upload feature and department messaging make this the most transparent complaint system I've ever used. Great initiative!","AM","linear-gradient(135deg,#D97706,#DC2626)","Amit Malhotra","Business Owner, Ward 12"]].map(([stars,quote,av,grad,name,role]) => (
              <div className="testi-card" key={name}>
                <div className="tc-stars">{"★".repeat(stars)}{"☆".repeat(5-stars)}</div>
                <div className="tc-quote">"{quote}"</div>
                <div className="tc-user"><div className="tc-av" style={{background:grad}}>{av}</div><div><div className="tc-name">{name}</div><div className="tc-role">{role}</div></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-h">Ready to make your<br/><em>city better?</em></h2>
          <p className="cta-sub">Join 8,400+ citizens already using Smart City Portal. Create your free account and file your first complaint in under 2 minutes.</p>
          <div className="cta-btns">
            <button className="cta-btn-p" onClick={() => setPage("register")}>🚀 Create Free Account</button>
            <button className="cta-btn-g" onClick={() => setPage("login")}>Sign In</button>
          </div>
        </div>
      </div>
    </div>
  );
}
