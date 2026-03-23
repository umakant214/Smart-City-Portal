import { useState } from "react";

const COMPLAINTS = [
  { id: "3185", title: "Street light not working", loc: "Park Road, Sec 2 · Electricity Board", date: "Resolved 7 Mar",  defaultComment: "The street light was fixed within 2 days. Very satisfied!", defaultStars: 4 },
  { id: "3170", title: "Garbage pile-up",           loc: "Colony 12 · Sanitation Dept",          date: "Resolved 3 Mar",  defaultComment: "",                                                       defaultStars: 3 },
];

export default function CitizenFeedback() {
  const [stars, setStars] = useState(Object.fromEntries(COMPLAINTS.map(c => [c.id, c.defaultStars])));

  const LABELS = ["","Poor","Below Average","Good","Very Good","Excellent"];

  return (
    <div className="panel active">
      <div className="page-intro"><h2>Feedback</h2><p>Rate resolved complaints and improve city services</p></div>
      <div className="grid-2">
        {COMPLAINTS.map((item) => (
          <div className="card" key={item.id} style={{ borderLeft: "4px solid var(--green)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 5 }}><span className="cid">#{item.id}</span><span className="badge b-resolved">Resolved</span></div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "var(--gray-900)" }}>{item.title}</div>
                <div style={{ fontSize: 12, color: "var(--gray-400)", marginTop: 2 }}>{item.loc}</div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, background: "var(--green-bg)", color: "var(--green)", padding: "4px 9px", borderRadius: 7, whiteSpace: "nowrap", alignSelf: "flex-start" }}>{item.date}</div>
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gray-600)", marginBottom: 8 }}>Overall experience</div>
            <div className="star-row" style={{ marginBottom: 6 }}>
              {[1,2,3,4,5].map(n => (
                <span key={n} className={`star${n <= (stars[item.id]||0) ? " on" : ""}`} onClick={() => setStars(prev => ({ ...prev, [item.id]: n }))}>★</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "var(--gray-400)", marginBottom: 14 }}>
              {stars[item.id] ? `${stars[item.id]}/5 — ${LABELS[stars[item.id]]}` : "Select rating"}
            </div>

            <div className="form-group">
              <label className="form-label">Comments</label>
              <textarea className="form-input" rows={3} placeholder="Share your experience…" defaultValue={item.defaultComment} />
            </div>
            <button className="btn btn-primary">Submit Feedback</button>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: "var(--sky)", borderColor: "var(--sky2)" }}>
        <div className="card-hd"><span className="card-title" style={{ color: "var(--navy2)" }}>My Feedback Summary</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={{ background: "#fff", borderRadius: 10, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: "var(--amber)", fontFamily: "var(--font-display)" }}>★ 3.7</div>
            <div style={{ fontSize: 11, color: "var(--gray-500)", marginTop: 3 }}>Average Rating</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: "var(--blue)", fontFamily: "var(--font-display)" }}>2</div>
            <div style={{ fontSize: 11, color: "var(--gray-500)", marginTop: 3 }}>Feedbacks Given</div>
          </div>
        </div>
      </div>
    </div>
  );
}
