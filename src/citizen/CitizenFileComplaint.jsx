import { useState } from "react";

const CATEGORIES = [
  { name: "Water Supply",  bg: "#EFF6FF", stroke: "#3B82F6", icon: <path d="M2 12h20"/> },
  { name: "Roads",         bg: "#F0FDF4", stroke: "#16A34A", icon: <><path d="M3 9h18M3 15h18"/></> },
  { name: "Sanitation",    bg: "#FEF2F2", stroke: "#EF4444", icon: <path d="M3 9l9-7 9 7v11H3z"/> },
  { name: "Electricity",   bg: "#FEF3C7", stroke: "#D97706", icon: <circle cx="12" cy="12" r="5"/> },
  { name: "Street Lights", bg: "#F5F3FF", stroke: "#7C3AED", icon: <circle cx="12" cy="12" r="10"/> },
  { name: "Other",         bg: "#F8FAFC", stroke: "#94A3B8", icon: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></> },
];

export default function CitizenFileComplaint() {
  const [selectedCat, setSelectedCat] = useState("Water Supply");

  return (
    <div className="panel active">
      <div className="page-intro"><h2>File a Complaint</h2><p>Report a civic issue in your area</p></div>

      <div className="step-bar" style={{ marginBottom: 22 }}>
        <div className="step-item active"><div className="step-num">1</div> Category</div><div className="step-sep" />
        <div className="step-item active"><div className="step-num">2</div> Details</div><div className="step-sep" />
        <div className="step-item todo"><div className="step-num">3</div> Location</div><div className="step-sep" />
        <div className="step-item todo"><div className="step-num">4</div> Submit</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 14 }}>
        <div>
          {/* Step 1 – Category */}
          <div className="card" style={{ marginBottom: 14 }}>
            <div className="card-hd"><span className="card-title">Step 1 — Select Category</span></div>
            <div className="cat-grid">
              {CATEGORIES.map(cat => (
                <div key={cat.name} className={`cat-card${selectedCat === cat.name ? " picked" : ""}`} onClick={() => setSelectedCat(cat.name)}>
                  <div className="cat-card-icon" style={{ background: cat.bg }}>
                    <svg width="18" height="18" fill="none" stroke={cat.stroke} strokeWidth="2" viewBox="0 0 24 24">{cat.icon}</svg>
                  </div>
                  <div className="cat-card-name">{cat.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2 – Details */}
          <div className="card" style={{ marginBottom: 14 }}>
            <div className="card-hd"><span className="card-title">Step 2 — Details</span></div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label req">Sub-category</label><select className="form-input"><option>No Water Supply</option><option>Pipe Leakage</option><option>Contamination</option><option>Low Pressure</option></select></div>
              <div className="form-group"><label className="form-label req">Priority</label><select className="form-input"><option>Low</option><option defaultValue>Medium</option><option>High</option></select></div>
            </div>
            <div className="form-group"><label className="form-label req">Title</label><input className="form-input" defaultValue="No water supply in Block B since last night" /></div>
            <div className="form-group"><label className="form-label req">Description</label><textarea className="form-input" defaultValue="No water supply since last night in entire Block B. About 40 households affected." /></div>
          </div>

          {/* Step 3 – Location */}
          <div className="card" style={{ marginBottom: 14 }}>
            <div className="card-hd"><span className="card-title">Step 3 — Location</span></div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label req">Ward</label><select className="form-input"><option>Ward 7</option><option>Ward 1</option><option>Ward 3</option></select></div>
              <div className="form-group"><label className="form-label req">Block</label><input className="form-input" defaultValue="Block B" /></div>
            </div>
            <div className="form-group"><label className="form-label req">Full Address / Landmark</label><input className="form-input" defaultValue="Ward 7, Block B, Near Water Storage Tank" /></div>
            <button className="btn btn-ghost btn-sm">📍 Use My Current Location</button>
          </div>

          {/* Step 4 – Photos */}
          <div className="card" style={{ marginBottom: 14 }}>
            <div className="card-hd"><span className="card-title">Step 4 — Photos</span></div>
            <div className="upload-zone" style={{ marginBottom: 10 }}>
              <div className="upload-icon"><svg width="18" height="18" fill="none" stroke="var(--blue)" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></div>
              <div className="upload-title">Click to upload photos</div>
              <div className="upload-sub">Up to 5 photos · JPG/PNG · max 5MB</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {["IMG 1","IMG 2"].map(lbl => <div key={lbl} style={{ width: 64, height: 64, borderRadius: 9, background: "var(--sky2)", border: "2px solid var(--blue3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "var(--blue)" }}>{lbl}</div>)}
              <div style={{ width: 64, height: 64, borderRadius: 9, background: "var(--gray-100)", border: "1.5px dashed var(--gray-300)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "var(--gray-300)", cursor: "pointer" }}>+</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="btn btn-primary" style={{ padding: "10px 24px", fontSize: 14 }}>Submit Complaint</button>
            <button className="btn btn-ghost">Save Draft</button>
            <span style={{ fontSize: 12, color: "var(--gray-400)" }}>You'll receive SMS confirmation</span>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card" style={{ marginBottom: 12 }}>
            <div className="card-hd"><span className="card-title">Location Map</span></div>
            <div className="map-mock">
              <svg width="24" height="24" fill="none" stroke="var(--blue3)" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Ward 7, Block B</span>
              <span style={{ fontSize: 11 }}>Tap to adjust pin</span>
            </div>
          </div>
          <div className="card" style={{ marginBottom: 12 }}>
            <div className="card-hd"><span className="card-title">Est. Response Time</span></div>
            <div style={{ background: "var(--sky)", borderRadius: 9, padding: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy2)" }}>Water Supply</div>
              <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--blue)" }}>Within 3 days</div>
              <div style={{ fontSize: 11, color: "var(--blue2)", marginTop: 3 }}>High priority escalated in 12 hrs</div>
            </div>
          </div>
          <div className="card">
            <div className="card-hd"><span className="card-title">Filing Tips</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[["✓","var(--green)","Specify exact location and address"],["✓","var(--green)","Upload clear photos for fast resolution"],["✓","var(--green)","Mention number of households affected"]].map(([icon,clr,txt]) => (
                <div key={txt} style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--gray-600)" }}><span style={{ color: clr, fontWeight: 700 }}>{icon}</span>{txt}</div>
              ))}
              <div style={{ height: 1, background: "var(--gray-100)" }} />
              {[["✗","var(--red)","No duplicate complaints"],["✗","var(--red)","No false or misleading reports"]].map(([icon,clr,txt]) => (
                <div key={txt} style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--gray-600)" }}><span style={{ color: clr, fontWeight: 700 }}>{icon}</span>{txt}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
