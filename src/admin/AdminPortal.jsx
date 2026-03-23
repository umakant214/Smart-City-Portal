import { useState } from "react";
import { NotifPanel, SearchIcon } from "../shared/TopBar";
import AdminDashboard    from "./AdminDashboard";
import AdminComplaints   from "./AdminComplaints";
import AdminUsers        from "./AdminUsers";
import AdminCategories   from "./AdminCategories";
import AdminAssignment   from "./AdminAssignment";
import AdminAnalytics    from "./AdminAnalytics";
import AdminNotifications from "./AdminNotifications";
import AdminLogin        from "./AdminLogin";

export default function AdminPortal({ onNavigate }) {
  const [activePanel, setActivePanel] = useState("p-dash");
  const [hdrTitle,    setHdrTitle]    = useState("Dashboard");

  const navItems = [
    { id: "p-dash",       label: "Dashboard",           badge: null },
    { id: "p-analytics",  label: "Reports & Analytics",  badge: null },
    { id: "p-users",      label: "User & Department",    badge: { cls: "blue", text: "14" } },
    { id: "p-categories", label: "Complaint Categories", badge: null },
    { id: "p-complaints", label: "Complaint Monitoring", badge: { cls: "red",  text: "8"  } },
    { id: "p-assign",     label: "Complaint Assignment", badge: null },
    { id: "p-notifs",     label: "Notifications & Alerts", badge: null },
    { id: "p-login",      label: "Admin Login",          badge: null },
  ];
  const navSections = { "p-dash": "Overview", "p-users": "Management", "p-notifs": "Communication", "p-login": "Account" };

  const notifItems = [
    { bg: "#FEE2E2", icon: <svg width="13" height="13" fill="none" stroke="#DC2626" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></svg>, text: "8 complaints flagged as urgent", time: "12 min ago" },
    { bg: "#F0FDF4", icon: <svg width="13" height="13" fill="none" stroke="#16A34A" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>, text: "Water Dept resolved #3198", time: "1 hr ago" },
    { bg: "#EFF6FF", icon: <svg width="13" height="13" fill="none" stroke="#2563EB" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>, text: "New citizen: Priya Kumar registered", time: "3 hr ago" },
  ];

  const navTo = (id, label) => { setActivePanel(id); setHdrTitle(label); };

  const panelMap = {
    "p-dash":       <AdminDashboard     navTo={navTo} />,
    "p-complaints": <AdminComplaints />,
    "p-users":      <AdminUsers />,
    "p-categories": <AdminCategories />,
    "p-assign":     <AdminAssignment />,
    "p-analytics":  <AdminAnalytics />,
    "p-notifs":     <AdminNotifications />,
    "p-login":      <AdminLogin navTo={navTo} />,
  };

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="zone-pill admin">
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Admin Zone
          </div>
          <div className="user-row">
            <div className="user-av red">SA</div>
            <div><div className="user-name">Super Admin</div><div className="user-sub">system administrator</div></div>
          </div>
        </div>

        {navItems.map((item) => (
          <div key={item.id}>
            {navSections[item.id] && <div className="nav-section">{navSections[item.id]}</div>}
            <div className={`nav-item${activePanel === item.id ? " admin-active" : ""}`} onClick={() => navTo(item.id, item.label)}>
              <svg className="ni" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {item.id === "p-dash"       && <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>}
                {item.id === "p-analytics"  && <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>}
                {item.id === "p-users"      && <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>}
                {item.id === "p-categories" && <><path d="M4 6h16M4 12h16M4 18h7"/></>}
                {item.id === "p-complaints" && <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></>}
                {item.id === "p-assign"     && <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>}
                {item.id === "p-notifs"     && <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>}
                {item.id === "p-login"      && <><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>}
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

      {/* Main content */}
      <div className="main-wrap">
        <header className="page-header">
          <div><div className="hdr-title">{hdrTitle}</div><div className="hdr-sub">Smart City Citizen Services</div></div>
          <div className="hdr-search">
            <div className="search-inner"><SearchIcon /><input placeholder="Search complaints, citizens…" /></div>
          </div>
          <div className="hdr-right">
            <NotifPanel items={notifItems} />
            <div className="hdr-divider" />
            <div className="profile-chip">
              <div className="user-av red" style={{ width: 28, height: 28, fontSize: 10, borderRadius: 7 }}>SA</div>
              <div><div className="profile-name">Super Admin</div><div className="profile-role">Administrator</div></div>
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
