export default function AdminCategories() {
  return (
    <div className="panel active">
      <div className="page-intro"><h2>Complaint Category Management</h2><p>Configure categories and SLA routing</p></div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Active Categories</span><button className="btn btn-primary btn-sm">+ Add Category</button></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Category</th><th>Sub-categories</th><th>Routes To</th><th>SLA (days)</th><th>Total</th><th>Actions</th></tr></thead><tbody>
          {[
            ["Water Supply","Leakage, No Supply, Quality","Water Supply Dept",3,842],
            ["Roads & Potholes","Pothole, Broken Road","Roads Dept",7,601],
            ["Sanitation","Garbage, Drain, Clean","Sanitation Dept",2,534],
            ["Electricity","Power Cut, Streetlight","Electricity Board",1,480],
          ].map(([cat,sub,dept,sla,total]) => (
            <tr key={cat}>
              <td><strong>{cat}</strong></td><td>{sub}</td><td>{dept}</td><td>{sla}</td><td>{total}</td>
              <td><div style={{ display: "flex", gap: 5 }}><button className="btn btn-ghost btn-sm">Edit</button><button className="btn btn-danger btn-sm">Del</button></div></td>
            </tr>
          ))}
        </tbody></table></div>
      </div>
    </div>
  );
}
