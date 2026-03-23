import { SearchIcon } from "../shared/TopBar";

export default function DeptComplaints({ navTo }) {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Assigned Complaints</h2><p>All complaints routed to Water Supply Department</p></div>
      <div className="card" style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <div className="search-inner" style={{ flex: 1, minWidth: 180 }}><SearchIcon /><input placeholder="Search…" /></div>
          <select className="form-input" style={{ width: 130 }}><option>All Status</option><option>Pending</option><option>In Progress</option><option>Resolved</option></select>
          <button className="btn btn-ghost btn-sm">Filter</button>
        </div>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Water Supply Complaints (66)</span></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Citizen</th><th>Issue</th><th>Location</th><th>Filed</th><th>SLA</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {[
            ["#3204","Rahul M.","No water supply","Ward 7 Block B","Today","var(--red)","12 hrs","b-pending","Pending","Start Work","btn-primary"],
            ["#3201","Neha R.","Pipe leakage","Laxmi Nagar D-4","2 days ago","var(--amber)","1 day","b-progress","In Progress","Mark Resolved","btn-success"],
            ["#3198","Dev G.","Contamination","Civil Lines H-12","4 days ago","var(--green)","Done","b-resolved","Resolved","View","btn-ghost"],
            ["#3195","Anika T.","Low pressure","Model Town B5","5 days ago","var(--green)","2 days","b-progress","In Progress","Mark Resolved","btn-success"],
          ].map(([id,cit,issue,loc,filed,clr,sla,bc,bs,action,btnCls]) => (
            <tr key={id}>
              <td><span className="cid">{id}</span></td><td>{cit}</td><td>{issue}</td><td>{loc}</td><td>{filed}</td>
              <td style={{ color: clr, fontWeight: 700 }}>{sla}</td>
              <td><span className={`badge ${bc}`}>{bs}</span></td>
              <td><button className={`btn ${btnCls} btn-sm`} onClick={() => navTo("dp-resolve","Resolution Management")}>{action}</button></td>
            </tr>
          ))}
        </tbody></table></div>
      </div>
    </div>
  );
}
