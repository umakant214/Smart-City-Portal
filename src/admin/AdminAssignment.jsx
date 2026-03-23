export default function AdminAssignment() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Complaint Assignment</h2><p>Route unassigned complaints to departments</p></div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Unassigned Complaints (42)</span></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Category</th><th>Citizen</th><th>Location</th><th>Filed</th><th>Assign To</th><th>Action</th></tr></thead><tbody>
          <tr>
            <td><span className="cid">#3204</span></td><td>Water Supply</td><td>Rahul M.</td><td>Ward 7</td><td>Today 9:30am</td>
            <td><select className="form-input" style={{ width: 150, padding: "5px 8px" }}><option>Select Dept</option><option defaultValue>Water Supply</option></select></td>
            <td><button className="btn btn-primary btn-sm">Assign</button></td>
          </tr>
          <tr>
            <td><span className="cid">#3199</span></td><td>Garbage</td><td>Sunita K.</td><td>Model Town</td><td>3 days ago</td>
            <td><select className="form-input" style={{ width: 150, padding: "5px 8px" }}><option>Select Dept</option><option>Sanitation</option></select></td>
            <td><button className="btn btn-primary btn-sm">Assign</button></td>
          </tr>
        </tbody></table></div>
      </div>
    </div>
  );
}
