export default function AdminUsers() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>User & Department Management</h2><p>Manage citizen accounts and department portals</p></div>
      <div className="grid-2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Departments (14)</span><button className="btn btn-primary btn-sm">+ Add</button></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Department</th><th>Head</th><th>Status</th><th>Action</th></tr></thead><tbody>
            {[["Water Supply","R. Sharma","b-resolved","Active"],["Roads & Infra","M. Patel","b-resolved","Active"],["Sanitation","K. Singh","b-resolved","Active"],["Electricity Board","P. Gupta","b-pending","Inactive"]].map(([dept,head,bc,bs]) => (
              <tr key={dept}><td><strong>{dept}</strong></td><td>{head}</td><td><span className={`badge ${bc}`}>{bs}</span></td><td><button className="btn btn-ghost btn-sm">Edit</button></td></tr>
            ))}
          </tbody></table></div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Citizens</span><button className="btn btn-ghost btn-sm">View All</button></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Name</th><th>Ward</th><th>Complaints</th><th>Status</th></tr></thead><tbody>
            {[["RM","Rahul M.","var(--blue)","Ward 7","4","b-resolved","Active"],["PK","Priya K.","#8B5CF6","Ward 3","2","b-resolved","Active"],["SU","Spam User","var(--red)","Ward 1","18","b-rejected","Blocked"]].map(([av,name,bg,ward,cnt,bc,bs]) => (
              <tr key={name}><td><div className="td-user"><div className="td-av" style={{ background: bg }}>{av}</div>{name}</div></td><td>{ward}</td><td>{cnt}</td><td><span className={`badge ${bc}`}>{bs}</span></td></tr>
            ))}
          </tbody></table></div>
        </div>
      </div>
    </div>
  );
}
