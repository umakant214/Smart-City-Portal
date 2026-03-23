import { useState, useEffect, useRef } from "react";

// ============================================================
//  SHARED ICONS
// ============================================================
export const HomeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
    <path d="M3 9l9-7 9 7v11H3z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

export const BellIcon = ({ size = 16 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 01-3.46 0"/>
  </svg>
);

export const SendIcon = () => (
  <svg width="13" height="13" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

export const SearchIcon = () => (
  <svg width="14" height="14" fill="none" stroke="#94A3B8" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

// ============================================================
//  TOPBAR (shared across all zones)
// ============================================================
export function TopBar({ active, onNavigate }) {
  const zones = [
    { key: "admin",   label: "Admin"      },
    { key: "dept",    label: "Department" },
    { key: "general", label: "General"    },
    { key: "citizen", label: "Citizen"    },
  ];
  const zoneLabels = {
    admin:   "Admin Zone",
    dept:    "Dept Zone",
    general: "Public Zone",
    citizen: "Citizen Zone",
  };
  return (
    <div className="topbar">
      <div className="topbar-logo">
        <div className="topbar-lm"><HomeIcon /></div>
        Smart City Portal
      </div>
      <div className="topbar-sep" />
      {zones.map(z => (
        <button
          key={z.key}
          className={`topbar-link${active === z.key ? " act" : ""}`}
          onClick={() => onNavigate(z.key)}
        >
          {z.label}
        </button>
      ))}
      <div className="topbar-right">
        <span className={`topbar-badge ${active}`}>{zoneLabels[active]}</span>
      </div>
    </div>
  );
}

// ============================================================
//  NOTIFICATION PANEL
// ============================================================
export function NotifPanel({ id, items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div style={{ position: "relative" }} ref={ref}>
      <button className="hdr-icon-btn" onClick={() => setOpen(o => !o)}>
        <BellIcon /><div className="notif-pip" />
      </button>
      <div className={`notif-panel${open ? " show" : ""}`}>
        <div className="notif-hd">
          <span className="notif-hd-title">Notifications</span>
          <span className="notif-clear" onClick={() => setOpen(false)}>Mark all read</span>
        </div>
        {items.map((item, i) => (
          <div className="notif-item" key={i}>
            <div className="notif-av" style={{ background: item.bg }}>{item.icon}</div>
            <div>
              <div className="notif-text">{item.text}</div>
              <div className="notif-time">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
