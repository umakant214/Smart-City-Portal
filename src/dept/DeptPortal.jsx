import { useState } from "react";
import { NotifPanel, SearchIcon } from "../shared/TopBar";
import DeptDashboard   from "./DeptDashboard";
import DeptComplaints  from "./DeptComplaints";
import DeptResolve     from "./DeptResolve";
import DeptComms       from "./DeptComms";
import DeptLogin       from "./DeptLogin";

export default function DeptPortal({ onNavigate }) {
  const [activePanel, setActivePanel] = useState("dp-dash");
  const [hdrTitle,    setHdrTitle]    = useState("Dashboard");

  const navItems = [
    { id: "dp-dash",       label: "Dashboard",             badge: null,                          section: "Main"    },
    { id: "dp-complaints", label: "Assigned Complaints",   badge: { cls: "amber", text: "8" }                      },
    { id: "dp-resolve",    label: "Resolution Management", badge: null                                              },
    { id: "dp-comms",      label: "Communications",        badge: { cls: "red",   text: "3" }                      },
    { id: "dp-login",      label: "Dept Login",            badge: null,                          section: "Account" },
  ];

  const notifItems = [
    { bg: "var(--amber-bg)", icon: <svg width="13" height="13" fill="none" stroke="var(--amber)" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></svg>, text: "3 new complaints assigned to dept", time: "30 min ago" },
    { bg: "var(--red-bg)",   icon: <svg width="13" height="13" fill="none" stroke="var(--red)"   strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></svg>, text: "SLA deadline for #3201 is tomorrow", time: "2 hr ago" },
  ];

  const navTo = (id, label) => { setActivePanel(id); setHdrTitle(label); };

  const panelMap = {
    "dp-dash":       <DeptDashboard  navTo={navTo} />,
    "dp-complaints": <DeptComplaints navTo={navTo} />,
    "dp-resolve":    <DeptResolve />,
    "dp-comms":      <DeptComms />,
    "dp-login":      <DeptLogin navTo={navTo} />,
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="zone-pill dept">
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11H3z"/></svg>
            Dept. Zone
          </div>
          <div className="user-row">
            <div className="user-av amber">WS</div>
            <div><div className="user-name">Water Supply Dept</div><div className="user-sub">dept. officer</div></div>
          </div>
        </div>

        {navItems.map((item) => (
          <div key={item.id}>
            {item.section && <div className="nav-section">{item.section}</div>}
            <div className={`nav-item${activePanel === item.id ? " dept-active" : ""}`} onClick={() => navTo(item.id, item.label)}>
              <svg className="ni" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {item.id === "dp-dash"       && <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>}
                {item.id === "dp-complaints" && <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>}
                {item.id === "dp-resolve"    && <polyline points="20 6 9 17 4 12"/>}
                {item.id === "dp-comms"      && <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>}
                {item.id === "dp-login"      && <><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>}
              </svg>
              <span className="nav-label">{item.label}</span>
              {item.badge && <span className={`nbadge ${item.badge.cls}`}>{item.badge.text}</span>}
            </div>
          </div>
        ))}

        <div className="sidebar-foot">
          <div className="logout-btn" onClick={() => onNavigate("general")}>
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </div>
        </div>
      </aside>

      <div className="main-wrap">
        <header className="page-header">
          <div><div className="hdr-title">{hdrTitle}</div><div className="hdr-sub">Water Supply Department</div></div>
          <div className="hdr-search"><div className="search-inner"><SearchIcon /><input placeholder="Search assigned complaints…" /></div></div>
          <div className="hdr-right">
            <NotifPanel items={notifItems} />
            <div className="hdr-divider" />
            <div className="profile-chip">
              <div className="user-av amber" style={{ width: 28, height: 28, fontSize: 10, borderRadius: 7 }}>WS</div>
              <div><div className="profile-name">Water Supply</div><div className="profile-role">Department</div></div>
              <span className="chevron">▾</span>
            </div>
          </div>
        </header>
        <div className="page-body">
          {panelMap[activePanel]}
        </div>
      </div>
    </div>
  );
}
