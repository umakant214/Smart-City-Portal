export default function GeneralAbout({ Footer }) {
  return (
    <div className="pub-page active">
      <div className="inner-hero">
        <div className="ih-tag">About Us</div>
        <div className="ih-title">Smart City Citizen Services</div>
        <p className="ih-sub">A final year engineering project demonstrating production-grade complaint automation for modern urban governance.</p>
      </div>
      <div className="sec-wrap">
        <div className="sec-inner" style={{maxWidth:900}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:32}}>
            <div style={{background:"#fff",border:"1px solid var(--g100)",borderRadius:"var(--rl)",padding:24}}>
              <div className="sec-eyebrow" style={{marginBottom:12}}>Mission</div>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:18,fontWeight:800,color:"var(--g900)",marginBottom:10}}>Why we built this</h3>
              <p style={{fontSize:13,color:"var(--g500)",lineHeight:1.8}}>Traditional complaint systems are slow and opaque. Smart City Portal automates routing, tracks resolution in real time, and brings accountability to every department.</p>
            </div>
            <div style={{background:"#fff",border:"1px solid var(--g100)",borderRadius:"var(--rl)",padding:24}}>
              <div className="sec-eyebrow" style={{marginBottom:12}}>Technology</div>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:18,fontWeight:800,color:"var(--g900)",marginBottom:10}}>Built with modern tools</h3>
              <p style={{fontSize:13,color:"var(--g500)",lineHeight:1.8}}>React · CSS3 (animations, glassmorphism) · JavaScript · Responsive Design · Role-based Access Control · Real-time notification model.</p>
            </div>
          </div>
          <div style={{background:"linear-gradient(135deg,var(--i1),var(--t1))",borderRadius:"var(--rl)",padding:28}}>
            <div style={{fontFamily:"'Sora',sans-serif",fontSize:15,fontWeight:800,color:"#fff",marginBottom:18}}>System Zones</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
              {[["Admin Zone","Full control, analytics, management","#FCA5A5"],["Dept Zone","Complaint handling and resolution","#FDE68A"],["Citizen Zone","File, track and give feedback","#86EFAC"],["General Zone","This public information portal","#7DD3FC"]].map(([title,desc,clr]) => (
                <div key={title} style={{background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.1)",borderRadius:10,padding:16}}>
                  <div style={{fontSize:11,fontWeight:700,color:clr,marginBottom:6}}>{title}</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,.5)"}}>{desc}</div>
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
