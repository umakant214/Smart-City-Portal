import { SearchIcon } from "../shared/TopBar";

export default function CitizenHistory({ navTo }) {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Complaint History</h2><p>All your filed complaints — click to view details</p></div>
      <div className="card" style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <div className="search-inner" style={{ flex: 1, minWidth: 180 }}><SearchIcon /><input placeholder="Search ID, category…" /></div>
          <select className="form-input" style={{ width: 130 }}><option>All Status</option><option>Pending</option><option>In Progress</option><option>Resolved</option></select>
          <button className="btn btn-primary btn-sm" onClick={() => navTo("cp-file","File Complaint")}>+ New Complaint</button>
        </div>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">All Complaints (7)</span><button className="btn btn-ghost btn-sm">Download PDF</button></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Title / Category</th><th>Location</th><th>Filed On</th><th>Department</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {[
            ["#3204","No water supply",   "Water Supply",      "Ward 7, Block B",    "15 Mar 2026","Water Dept",      "prio-h","High",  "b-pending", "Pending",     "Track"   ],
            ["#3201","Large pothole",     "Roads & Potholes",  "MG Road, Sec 4",     "13 Mar 2026","Roads Dept",      "prio-m","Medium","b-progress","In Progress", "Track"   ],
            ["#3185","Street light out",  "Street Lights",     "Park Road, Sec 2",   "7 Mar 2026", "Electricity Board","prio-l","Low",   "b-resolved","Resolved",   "Feedback"],
            ["#3170","Garbage pile-up",   "Sanitation",        "Colony 12, Lane 3",  "1 Mar 2026", "Sanitation Dept", "prio-m","Medium","b-resolved","Resolved",   "Feedback"],
          ].map(([id,title,cat,loc,date,dept,pc,pv,bc,bs,action]) => (
            <tr key={id}>
              <td><span className="cid">{id}</span></td>
              <td><div style={{ fontSize: 13, fontWeight: 700 }}>{title}</div><div style={{ fontSize: 11, color: "var(--gray-400)" }}>{cat}</div></td>
              <td>{loc}</td><td>{date}</td><td>{dept}</td>
              <td><span className={pc}>{pv}</span></td>
              <td><span className={`badge ${bc}`}>{bs}</span></td>
              <td><button className={`btn ${bs==="Resolved"?"btn-success":"btn-ghost"} btn-sm`} onClick={() => navTo(bs==="Resolved"?"cp-feedback":"cp-track", bs==="Resolved"?"Feedback":"Track Complaints")}>{action}</button></td>
            </tr>
          ))}
        </tbody></table></div>
      </div>
    </div>
  );
}
