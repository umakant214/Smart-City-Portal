export default function GeneralContact({ Footer }) {
  return (
    <div className="pub-page active">
      <div className="inner-hero">
        <div className="ih-tag">Contact</div>
        <div className="ih-title">Contact & Support</div>
        <p className="ih-sub">We're here to help. Reach out through any channel below.</p>
      </div>

      <div className="sec-wrap">
        <div className="contact-grid">
          {/* Info cards */}
          <div className="contact-infos">
            {[
              ["var(--t2)",    "rgba(14,107,138,.1)",    "Email Support",     "helpdesk@smartcity.gov.in", "Reply within 24 hours"   ],
              ["var(--green)", "rgba(14,164,114,.1)",    "Toll Free Helpdesk","1800-XXX-XXXX",             "Mon–Sat, 9am–6pm"        ],
              ["var(--a1)",    "rgba(249,115,22,.1)",    "Emergency Issues",  "Water & Electricity",       "24/7 priority line"      ],
            ].map(([clr,bg,lbl,val,sub]) => (
              <div className="contact-card" key={lbl}>
                <div className="cc-icon" style={{background:bg}}>
                  <svg width="18" height="18" fill="none" stroke={clr} strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
                </div>
                <div className="cc-label">{lbl}</div>
                <div className="cc-value">{val}</div>
                <div className="cc-sub">{sub}</div>
              </div>
            ))}
          </div>

          {/* Message form */}
          <div style={{background:"#fff",border:"1px solid var(--g200)",borderRadius:"var(--rxl)",padding:28,boxShadow:"var(--sh-sm)"}}>
            <div style={{fontFamily:"'Sora',sans-serif",fontSize:16,fontWeight:800,color:"var(--g900)",marginBottom:20}}>Send a Message</div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Name</label><input className="form-input" placeholder="Full name"/></div>
              <div className="form-group"><label className="form-label">Phone / Email</label><input className="form-input" placeholder="Contact details"/></div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <select className="form-input" style={{cursor:"pointer"}}>
                <option>General Enquiry</option><option>Technical Support</option><option>Complaint Follow-up</option><option>Bug Report</option>
              </select>
            </div>
            <div className="form-group"><label className="form-label">Message</label><textarea className="form-input" rows={4} placeholder="Describe your issue or question…"/></div>
            <button className="sbtn">Send Message</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
