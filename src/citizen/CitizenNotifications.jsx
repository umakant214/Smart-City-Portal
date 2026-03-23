export default function CitizenNotifications({ navTo }) {
  const notifs = [
    { icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>, bg: "var(--sky)",       stroke: "var(--blue)",  title: "Status Updated: Complaint #3204", unread: true,  body: "Your water supply complaint is now In Progress. A field team has been dispatched.", time: "1 hr ago",   action: "track" },
    { icon: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>,       bg: "var(--sky)",       stroke: "var(--blue)",  title: "Message from Water Supply Dept",  unread: false, body: '"Team is on-site. Supply restored by evening. Apologies for inconvenience."',       time: "2 hr ago"  },
    { icon: <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>,                      bg: "var(--amber-bg)",  stroke: "var(--amber)", title: "Scheduled Maintenance — Ward 7",   unread: false, body: "Water supply interruption on 17 Mar 2026, 10am–2pm in Wards 5, 6, 7.",              time: "Yesterday" },
    { icon: <polyline points="20 6 9 17 4 12"/>,                                          bg: "var(--green-bg)",  stroke: "var(--green)", title: "Complaint #3185 Resolved ✓",      unread: false, body: "Street light repaired. Please share your feedback.",                               time: "Last week",  feedback: true  },
  ];

  return (
    <div className="panel active">
      <div className="page-intro"><h2>Notifications</h2><p>Real-time updates on all your complaints</p></div>
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {["All (6)","Unread (3)","Status Updates","Dept Messages"].map(lbl => (
          <button key={lbl} className={`btn btn-${lbl==="All (6)"?"primary":"ghost"} btn-sm`}>{lbl}</button>
        ))}
        <button className="btn btn-ghost btn-sm" style={{ marginLeft: "auto" }}>Mark all read</button>
      </div>
      <div className="card">
        {notifs.map((notif, i) => (
          <div key={i} style={{ display: "flex", gap: 13, alignItems: "flex-start", padding: "14px 0", borderBottom: i < notifs.length - 1 ? "1px solid var(--gray-50)" : "none" }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: notif.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="16" height="16" fill="none" stroke={notif.stroke} strokeWidth="2" viewBox="0 0 24 24">{notif.icon}</svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--gray-900)" }}>{notif.title}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "var(--gray-400)" }}>{notif.time}</span>
                  {notif.unread && <span style={{ fontSize: 10, fontWeight: 700, background: "var(--sky)", color: "var(--blue2)", padding: "2px 7px", borderRadius: 99 }}>Unread</span>}
                </div>
              </div>
              <p style={{ fontSize: 13, color: "var(--gray-600)", lineHeight: 1.5 }}>{notif.body}</p>
              {notif.action === "track"    && <div style={{ marginTop: 7 }}><button className="btn btn-ghost btn-sm" onClick={() => navTo("cp-track","Track Complaints")}>Track Complaint →</button></div>}
              {notif.feedback              && <div style={{ marginTop: 7 }}><button className="btn btn-success btn-sm" onClick={() => navTo("cp-feedback","Feedback")}>⭐ Leave Feedback</button></div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
