import { useState } from "react";

const FAQS = [
  ["How long does resolution take?",     "Average resolution is 4.2 days. SLA: Electricity 1 day, Water 3 days, Roads 7 days. High priority complaints are escalated in 12 hours."],
  ["Can I track my complaint status?",   "Yes. Log in and visit \"Track Complaints\" to see a live 5-step timeline from filing to resolution."],
  ["What if my complaint is rejected?",  "Rejection reasons are always provided. You may re-file with corrected details or appeal via the Contact page."],
];

const STEPS = [
  ["Register a citizen account",          "Sign up with your name, mobile, Aadhaar, and ward details. Aadhaar verification required for genuine complaints."],
  ["Select the correct complaint category","Choose from Water, Electricity, Roads, Sanitation, Street Lights, or Other. Wrong categories delay routing and resolution."],
  ["Provide accurate location details",   "Use GPS pin or enter ward, block, and street address. Include a nearby landmark for faster field team response."],
  ["Upload supporting photos (up to 5)", "Clear photos significantly speed up verification and resolution. Show the issue clearly from multiple angles."],
  ["Write a clear, detailed description", "State when the issue started, how many people are affected, and any previous attempts to report it."],
  ["Track and provide feedback",          "Monitor real-time progress and rate the resolution quality once completed. Your feedback improves city services."],
];

export default function GeneralGuidelines({ Footer }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="pub-page active">
      <div className="inner-hero">
        <div className="ih-tag">Guidelines</div>
        <div className="ih-title">How to File a Complaint</div>
        <p className="ih-sub">Follow these steps for the fastest resolution of your civic issue.</p>
      </div>

      <div className="sec-wrap">
        <div className="sec-inner" style={{maxWidth:800}}>
          {/* Steps */}
          <div className="guide-list">
            {STEPS.map(([title,desc],i) => (
              <div className="guide-item" key={i}>
                <div className="guide-num">{i+1}</div>
                <div><div className="guide-title">{title}</div><div className="guide-desc">{desc}</div></div>
              </div>
            ))}
          </div>

          {/* Do NOT */}
          <div style={{background:"linear-gradient(135deg,var(--red-bg),#FFF1F2)",border:"1px solid var(--red-border)",borderRadius:"var(--rl)",padding:22,marginTop:28}}>
            <div style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:800,color:"var(--red)",marginBottom:14}}>⚠ Do NOT</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {["File duplicate complaints for the same issue","Submit false or fabricated reports","Use offensive language in descriptions","Report non-civic personal disputes"].map(txt => (
                <div key={txt} style={{display:"flex",gap:8,fontSize:13,color:"var(--g600)",background:"#fff",borderRadius:9,padding:11}}>
                  <span style={{color:"var(--red)",fontWeight:700,flexShrink:0}}>✗</span>{txt}
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div style={{marginTop:36}}>
            <div className="sec-eyebrow" style={{display:"block",marginBottom:16}}>FAQ</div>
            <div className="faq-list" style={{margin:0}}>
              {FAQS.map(([q,a],i) => (
                <div className={`faq-item${openFaq===i?" faq-open":""}`} key={i}>
                  <div className="faq-q" onClick={() => setOpenFaq(openFaq===i?null:i)}>
                    {q}<span className="faq-chev">▼</span>
                  </div>
                  <div className="faq-a">{a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
