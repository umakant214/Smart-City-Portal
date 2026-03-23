import { useState } from "react";
import { HomeIcon } from "../shared/TopBar";
import GeneralHome       from "./GeneralHome";
import GeneralAbout      from "./GeneralAbout";
import GeneralGuidelines from "./GeneralGuidelines";
import GeneralNotices    from "./GeneralNotices";
import GeneralContact    from "./GeneralContact";
import GeneralLogin      from "./GeneralLogin";
import GeneralRegister   from "./GeneralRegister";

// ── Shared Footer (needs setPage, lives inside GeneralPortal scope) ─────────
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">
            <div className="footer-brand-mark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11H3z"/></svg>
            </div>
            Smart City Services
          </div>
          <div className="footer-brand-desc">A digital governance initiative by the Municipal Corporation to streamline citizen complaint automation and resolution.</div>
        </div>
        <div>
          <div className="footer-col-title">Pages</div>
          {["home","about","guidelines","notices","contact"].map(p => (
            <button key={p} className="footer-lnk" onClick={() => setPage(p)}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>
          ))}
        </div>
        <div>
          <div className="footer-col-title">Account</div>
          {["register","login"].map(p => (
            <button key={p} className="footer-lnk" onClick={() => setPage(p)}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>
          ))}
          <button className="footer-lnk">Privacy Policy</button>
          <button className="footer-lnk">Terms of Service</button>
        </div>
        <div>
          <div className="footer-col-title">Contact</div>
          <button className="footer-lnk">helpdesk@smartcity.gov.in</button>
          <button className="footer-lnk">1800-XXX-XXXX (Toll Free)</button>
          <button className="footer-lnk">Mon–Sat, 9am–6pm</button>
          <button className="footer-lnk" onClick={() => setPage("contact")}>Send Message →</button>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2026 Smart City Municipal Corporation. All rights reserved.</span>
        <div className="footer-socials">
          {[
            <path key="tw" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>,
            <path key="gh" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>,
          ].map((icon,i) => (
            <div key={i} className="fsoc-btn">
              <svg width="13" height="13" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── Main GeneralPortal ───────────────────────────────────────────────────────
export default function GeneralPortal({ onNavigate }) {
  const [page, setPage] = useState("home");

  const footer = <Footer setPage={setPage} />;

  const pages = {
    home:       <GeneralHome       setPage={setPage} />,
    about:      <GeneralAbout      Footer={() => footer} />,
    guidelines: <GeneralGuidelines Footer={() => footer} />,
    notices:    <GeneralNotices    Footer={() => footer} />,
    contact:    <GeneralContact    Footer={() => footer} />,
    login:      <GeneralLogin      setPage={setPage} onNavigate={onNavigate} />,
    register:   <GeneralRegister   setPage={setPage} onNavigate={onNavigate} />,
  };

  return (
    <div className="pub-wrap">
      {/* Glassmorphism Nav */}
      <nav className="gnav">
        <div className="gnav-logo" onClick={() => setPage("home")}>
          <div className="gnav-logo-mark"><HomeIcon /></div>
          <span className="gnav-brand">Smart<span>City</span></span>
        </div>
        <div className="gnav-links">
          {["home","about","guidelines","notices","contact"].map(p => (
            <button key={p} className={`gnav-link${page===p?" gnav-act":""}`} onClick={() => setPage(p)}>
              {p.charAt(0).toUpperCase()+p.slice(1)}
            </button>
          ))}
        </div>
        <div className="gnav-right">
          <span className="gnav-pill">8,421 citizens registered</span>
          <button className="gnav-btn-ghost" onClick={() => setPage("login")}>Login</button>
          <button className="gnav-btn-solid" onClick={() => setPage("register")}>Register Free</button>
        </div>
      </nav>

      <div className="pub-scroll">
        {pages[page]}
      </div>
    </div>
  );
}
