import { SearchIcon } from "../shared/TopBar";

export default function AdminComplaints() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Complaint Monitoring</h2><p>Track and manage all filed complaints</p></div>
      <div className="card" style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <div className="search-inner" style={{ flex: 1, minWidth: 180 }}><SearchIcon /><input placeholder="Search ID, category, citizen…" /></div>
          <select className="form-input" style={{ width: 130 }}><option>All Status</option><option>Pending</option><option>In Progress</option><option>Resolved</option></select>
          <select className="form-input" style={{ width: 150 }}><option>All Departments</option><option>Water Supply</option><option>Roads</option><option>Sanitation</option></select>
          <button className="btn btn-ghost btn-sm">Filter</button>
          <button className="btn btn-primary btn-sm">+ New</button>
        </div>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">All Complaints (3,204)</span><button className="btn btn-ghost btn-sm">Export CSV</button></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Citizen</th><th>Category</th><th>Location</th><th>Dept</th><th>Priority</th><th>Filed</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {[
            ["#3204","RM","Rahul M.","var(--blue)","Water Supply","Ward 7, Block B","Water Dept","prio-h","High","Today","b-pending","Pending"],
            ["#3203","PK","Priya K.","#8B5CF6","Roads","MG Road Sec 4","Roads Dept","prio-m","Medium","Today","b-progress","In Progress"],
            ["#3202","AS","Amit S.","#F59E0B","Sanitation","Colony 12 Ln 3","Sanitation","prio-l","Low","Yesterday","b-resolved","Resolved"],
            ["#3201","NR","Neha R.","var(--green)","Electricity","Laxmi Nagar D-4","Electricity","prio-h","High","2 days ago","b-progress","In Progress"],
            ["#3200","VT","Vijay T.","var(--red)","Street Light","Park Rd Sec 2","Electricity","prio-l","Low","3 days ago","b-resolved","Resolved"],
          ].map(([id,av,name,bg,cat,loc,dept,pc,pv,filed,bc,bs]) => (
            <tr key={id}>
              <td><span className="cid">{id}</span></td>
              <td><div className="td-user"><div className="td-av" style={{ background: bg }}>{av}</div>{name}</div></td>
              <td>{cat}</td><td>{loc}</td><td>{dept}</td>
              <td><span className={pc}>{pv}</span></td>
              <td>{filed}</td>
              <td><span className={`badge ${bc}`}>{bs}</span></td>
              <td><button className="btn btn-ghost btn-sm">View</button></td>
            </tr>
          ))}
        </tbody></table></div>
        <div className="pg-row"><span className="pg-info">Showing 1–5 of 3,204</span><div className="pg-btns"><button className="btn btn-ghost btn-sm">← Prev</button><button className="btn btn-primary btn-sm">1</button><button className="btn btn-ghost btn-sm">2</button><button className="btn btn-ghost btn-sm">Next →</button></div></div>
      </div>
    </div>
  );
}
