import { useState } from "react";
import { NotifPanel, SearchIcon } from "../shared/TopBar";
import CitizenDashboard     from "./CitizenDashboard";
import CitizenFileComplaint from "./CitizenFileComplaint";
import CitizenHistory       from "./CitizenHistory";
import CitizenTrack         from "./CitizenTrack";
import CitizenNotifications from "./CitizenNotifications";
import CitizenFeedback      from "./CitizenFeedback";
import CitizenProfile       from "./CitizenProfile";
import CitizenLogin         from "./CitizenLogin";

export default function CitizenPortal({ onNavigate }) {
  const [activePanel, setActivePanel] = useState("cp-dash");
  const [hdrTitle,    setHdrTitle]    = useState("My Dashboard");

  const navItems = [
    { id: "cp-dash",     label: "My Dashboard",      badge: null,                          section: "My Services" },
    { id: "cp-file",     label: "File Complaint",     badge: null                                                 },
    { id: "cp-history",  label: "Complaint History",  badge: null                                                 },
    { id: "cp-track",    label: "Track Complaints",   badge: { cls: "blue",  text: "2" }                         },
    { id: "cp-notifs",   label: "Notifications",      badge: { cls: "red",   text: "3" }                         },
    { id: "cp-feedback", label: "Feedback",           badge: { cls: "amber", text: "2" }                         },
    { id: "cp-profile",  label: "My Profile",         badge: null,                          section: "Account"   },
    { id: "cp-login",    label: "Login / Register",   badge: null                                                 },
  ];

  const notifItems = [
    { bg: "var(--green-bg)", icon: <svg width="13" height="13" fill="none" stroke="var(--green)" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>, text: "Complaint #3204 is now In Progress", time: "1 hr ago" },
    { bg: "var(--sky)",      icon: <svg width="13" height="13" fill="none" stroke="var(--blue)"  strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>, text: "Water Dept: Team dispatched to you", time: "2 hr ago" },
    { bg: "var(--amber-bg)",icon: <svg width="13" height="13" fill="none" stroke="var(--amber)" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>, text: "Maintenance notice for Ward 7", time: "Yesterday" },
  ];

  const navTo = (id, label) => { setActivePanel(id); setHdrTitle(label); };

  const panelMap = {
    "cp-dash":     <CitizenDashboard     navTo={navTo} />,
    "cp-file":     <CitizenFileComplaint />,
    "cp-history":  <CitizenHistory       navTo={navTo} />,
    "cp-track":    <CitizenTrack />,
    "cp-notifs":   <CitizenNotifications navTo={navTo} />,
    "cp-feedback": <CitizenFeedback />,
    "cp-profile":  <CitizenProfile />,
    "cp-login":    <CitizenLogin         navTo={navTo} />,
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="zone-pill citizen">
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Citizen Zone
          </div>
          <div className="user-row">
            <div className="user-av green">RK</div>
            <div><div className="user-name">Rahul Kumar</div><div className="user-sub">Ward 7, Block B</div></div>
          </div>
        </div>

        {navItems.map(item => (
          <div key={item.id}>
            {item.section && <div className="nav-section">{item.section}</div>}
            <div className={`nav-item${activePanel === item.id ? " active" : ""}`} onClick={() => navTo(item.id, item.label)}>
              <svg className="ni" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {item.id === "cp-dash"     && <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>}
                {item.id === "cp-file"     && <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>}
                {item.id === "cp-history"  && <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>}
                {item.id === "cp-track"    && <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}
                {item.id === "cp-notifs"   && <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>}
                {item.id === "cp-feedback" && <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>}
                {item.id === "cp-profile"  && <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>}
                {item.id === "cp-login"    && <><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>}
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
          <div><div className="hdr-title">{hdrTitle}</div><div className="hdr-sub">Welcome back, Rahul</div></div>
          <div className="hdr-search"><div className="search-inner"><SearchIcon /><input placeholder="Track complaint by ID…" /></div></div>
          <div className="hdr-right">
            <NotifPanel items={notifItems} />
            <div className="hdr-divider" />
            <div className="profile-chip">
              <div className="user-av green" style={{ width: 28, height: 28, fontSize: 10, borderRadius: 7 }}>RK</div>
              <div><div className="profile-name">Rahul Kumar</div><div className="profile-role">Citizen</div></div>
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
