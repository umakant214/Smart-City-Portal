// Global CSS for Smart City App

// ============================================================
//  GLOBAL CSS (injected once via a style tag)
// ============================================================
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --i1:#1E0F5C; --i2:#2D1B8B; --i3:#3D2DB8;
  --t1:#0A3D52; --t2:#0E6B8A; --t3:#16A8D4;
  --a1:#F97316; --a2:#FB923C;
  --white:#FFFFFF; --off-white:#F0F4FF;
  --g50:#F7F9FC; --g100:#EFF3FA; --g200:#DFE7F5;
  --g300:#C0CDE5; --g400:#8897B8; --g500:#5A6990;
  --g600:#3B4D72; --g700:#243358; --g900:#0D1525;
  --green:#0EA472; --green-bg:#EAFAF4; --green-border:#A7EED6;
  --amber:#D97706; --amber-bg:#FFFBEB; --amber-border:#FDE68A;
  --red:#DC2626; --red-bg:#FEF2F2; --red-border:#FECACA;
  --blue:#3B82F6; --blue2:#2563EB; --blue3:#60A5FA;
  --sky:#EFF6FF; --sky2:#DBEAFE;
  --violet:#7C3AED; --violet-bg:#F5F3FF;
  --navy2:#1E40AF; --gray-50:#F8FAFC; --gray-100:#F1F5F9;
  --gray-200:#E2E8F0; --gray-300:#CBD5E1; --gray-400:#94A3B8;
  --gray-500:#64748B; --gray-600:#475569; --gray-800:#1E293B;
  --gray-900:#0F172A;
  --font-display:'Sora',sans-serif;
  --font-body:'Plus Jakarta Sans',sans-serif;
  --rr:14px; --rl:20px; --rxl:28px;
  --sh-sm:0 2px 8px rgba(13,21,37,.1),0 1px 3px rgba(13,21,37,.07);
  --sh-md:0 6px 24px rgba(13,21,37,.12),0 2px 8px rgba(13,21,37,.07);
  --sh-lg:0 16px 48px rgba(13,21,37,.16),0 4px 12px rgba(13,21,37,.08);
  --sh-xl:0 28px 80px rgba(13,21,37,.22),0 8px 24px rgba(13,21,37,.1);
  --tr:.22s cubic-bezier(.4,0,.2,1);
}
*,::before,::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:var(--font-body);background:var(--g50);color:var(--g700);font-size:14px;line-height:1.55;-webkit-font-smoothing:antialiased;}
button{font-family:inherit;cursor:pointer;border:none;outline:none;}
input,select,textarea{font-family:inherit;outline:none;}

/* TOPBAR */
.topbar{position:fixed;top:0;left:0;right:0;z-index:1000;height:40px;background:var(--i1);display:flex;align-items:center;padding:0 18px;gap:6px;}
.topbar-logo{font-size:12px;font-weight:700;color:#fff;display:flex;align-items:center;gap:7px;margin-right:8px;}
.topbar-lm{width:24px;height:24px;background:var(--t3);border-radius:6px;display:flex;align-items:center;justify-content:center;}
.topbar-sep{width:1px;height:15px;background:rgba(255,255,255,.15);margin:0 5px;}
.topbar-link{padding:3px 10px;border-radius:99px;font-size:12px;font-weight:600;color:rgba(255,255,255,.5);cursor:pointer;transition:var(--tr);background:none;border:none;}
.topbar-link:hover{color:#fff;background:rgba(255,255,255,.1);}
.topbar-link.act{color:#fff;background:rgba(22,168,212,.35);border:1px solid rgba(22,168,212,.5);}
.topbar-right{margin-left:auto;}
.topbar-badge{font-size:10px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 8px;border-radius:99px;}
.topbar-badge.general{background:rgba(22,168,212,.25);color:#7DD3FC;border:1px solid rgba(22,168,212,.3);}
.topbar-badge.admin{background:rgba(220,38,38,.25);color:#FCA5A5;border:1px solid rgba(220,38,38,.3);}
.topbar-badge.dept{background:rgba(217,119,6,.25);color:#FDE68A;border:1px solid rgba(217,119,6,.3);}
.topbar-badge.citizen{background:rgba(14,164,114,.25);color:#6EE7B7;border:1px solid rgba(14,164,114,.3);}

/* APP SHELL */
.app-shell{display:flex;height:calc(100vh - 40px);margin-top:40px;overflow:hidden;}
.sidebar{width:220px;flex-shrink:0;background:#fff;border-right:1px solid var(--g200);display:flex;flex-direction:column;overflow-y:auto;}
.sidebar-brand{padding:16px;border-bottom:1px solid var(--g100);}
.zone-pill{display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:99px;margin-bottom:12px;}
.zone-pill.admin{background:var(--red-bg);color:var(--red);}
.zone-pill.dept{background:var(--amber-bg);color:var(--amber);}
.zone-pill.citizen{background:var(--green-bg);color:var(--green);}
.user-row{display:flex;align-items:center;gap:10px;}
.user-av{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;font-family:var(--font-display);color:#fff;flex-shrink:0;}
.user-av.red{background:linear-gradient(135deg,#DC2626,#EF4444);}
.user-av.amber{background:linear-gradient(135deg,#D97706,#F59E0B);}
.user-av.green{background:linear-gradient(135deg,#059669,#10B981);}
.user-av.blue{background:linear-gradient(135deg,#2563EB,#3B82F6);}
.user-name{font-size:13px;font-weight:700;color:var(--g900);}
.user-sub{font-size:11px;color:var(--g400);}
.nav-section{padding:16px 16px 6px;font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--g300);}
.nav-item{display:flex;align-items:center;gap:9px;padding:9px 16px;cursor:pointer;color:var(--g500);font-size:13px;font-weight:600;transition:var(--tr);position:relative;}
.nav-item:hover{background:var(--g50);color:var(--g700);}
.nav-item.active{background:var(--sky);color:var(--blue2);font-weight:700;}
.nav-item.active::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--blue2);border-radius:0 3px 3px 0;}
.nav-item.admin-active{background:var(--red-bg);color:var(--red);font-weight:700;}
.nav-item.admin-active::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red);border-radius:0 3px 3px 0;}
.nav-item.dept-active{background:var(--amber-bg);color:var(--amber);font-weight:700;}
.nav-item.dept-active::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--amber);border-radius:0 3px 3px 0;}
.ni{width:16px;height:16px;flex-shrink:0;opacity:.7;}
.nav-label{flex:1;}
.nbadge{font-size:10px;font-weight:700;padding:1px 7px;border-radius:99px;}
.nbadge.blue{background:var(--sky);color:var(--blue2);}
.nbadge.red{background:var(--red-bg);color:var(--red);}
.nbadge.amber{background:var(--amber-bg);color:var(--amber);}
.sidebar-foot{margin-top:auto;padding:12px;border-top:1px solid var(--g100);}
.logout-btn{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:9px;color:var(--g400);font-size:13px;font-weight:600;cursor:pointer;transition:var(--tr);}
.logout-btn:hover{background:var(--red-bg);color:var(--red);}

/* MAIN WRAP */
.main-wrap{flex:1;display:flex;flex-direction:column;overflow:hidden;}
.page-header{display:flex;align-items:center;gap:14px;padding:0 24px;height:60px;border-bottom:1px solid var(--g100);background:#fff;flex-shrink:0;}
.hdr-title{font-family:var(--font-display);font-size:16px;font-weight:800;color:var(--g900);}
.hdr-sub{font-size:12px;color:var(--g400);margin-top:1px;}
.hdr-search{flex:1;max-width:320px;}
.search-inner{display:flex;align-items:center;gap:8px;background:var(--g50);border:1.5px solid var(--g200);border-radius:9px;padding:7px 12px;}
.search-inner input{background:transparent;border:none;font-size:13px;color:var(--g700);width:100%;}
.hdr-right{margin-left:auto;display:flex;align-items:center;gap:10px;}
.hdr-icon-btn{position:relative;width:36px;height:36px;border-radius:9px;background:var(--g100);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--g600);}
.hdr-icon-btn:hover{background:var(--g200);}
.notif-pip{position:absolute;top:8px;right:8px;width:7px;height:7px;border-radius:50%;background:var(--red);border:1.5px solid #fff;}
.hdr-divider{width:1px;height:22px;background:var(--g200);}
.profile-chip{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:10px;cursor:pointer;transition:var(--tr);}
.profile-chip:hover{background:var(--g100);}
.profile-name{font-size:12px;font-weight:700;color:var(--g900);}
.profile-role{font-size:10px;color:var(--g400);}
.chevron{font-size:10px;color:var(--g300);}

/* NOTIFICATION PANEL */
.notif-panel{position:absolute;top:calc(100% + 8px);right:0;width:300px;background:#fff;border:1px solid var(--g200);border-radius:14px;box-shadow:var(--sh-lg);z-index:200;display:none;}
.notif-panel.show{display:block;}
.notif-hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--g100);}
.notif-hd-title{font-size:13px;font-weight:700;color:var(--g900);}
.notif-clear{font-size:11px;color:var(--blue);cursor:pointer;font-weight:600;}
.notif-item{display:flex;align-items:flex-start;gap:10px;padding:12px 16px;border-bottom:1px solid var(--g50);}
.notif-item:last-child{border:none;}
.notif-av{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.notif-text{font-size:12px;font-weight:600;color:var(--g700);}
.notif-time{font-size:11px;color:var(--g300);margin-top:2px;}

/* PAGE BODY */
.page-body{flex:1;overflow-y:auto;padding:20px 24px;background:var(--g50);}
.panel{display:none;}
.panel.active{display:block;}
.page-intro{margin-bottom:16px;}
.page-intro h2{font-family:var(--font-display);font-size:20px;font-weight:800;color:var(--g900);letter-spacing:-.02em;}
.page-intro p{font-size:13px;color:var(--g400);margin-top:3px;}

/* CARDS */
.card{background:#fff;border:1px solid var(--g200);border-radius:var(--rl);padding:16px;margin-bottom:14px;}
.card-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.card-title{font-size:13px;font-weight:700;color:var(--g900);}
.card-action{font-size:12px;color:var(--blue);cursor:pointer;font-weight:600;}

/* STAT CARDS */
.stat-grid{display:grid;gap:12px;margin-bottom:14px;}
.stat-grid.four{grid-template-columns:repeat(4,1fr);}
.stat-grid.five{grid-template-columns:repeat(5,1fr);}
.stat-card{background:#fff;border:1px solid var(--g200);border-radius:var(--rl);padding:14px;display:flex;flex-direction:column;gap:6px;}
.stat-icon{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;}
.stat-lbl{font-size:11px;font-weight:700;color:var(--g400);text-transform:uppercase;letter-spacing:.05em;}
.stat-val{font-family:var(--font-display);font-size:26px;font-weight:800;color:var(--g900);letter-spacing:-.02em;}
.stat-trend{font-size:11px;font-weight:600;}
.stat-trend.up{color:var(--green);}
.stat-trend.dn{color:var(--red);}
.stat-trend.neu{color:var(--g400);}
.sc-blue{border-left:3px solid var(--blue);}
.sc-green{border-left:3px solid var(--green);}
.sc-amber{border-left:3px solid var(--amber);}
.sc-red{border-left:3px solid var(--red);}
.sc-violet{border-left:3px solid var(--violet);}

/* GRIDS */
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;}
.grid-2-1{display:grid;grid-template-columns:2fr 1fr;gap:14px;margin-bottom:14px;}

/* TABLE */
.tbl-wrap{overflow-x:auto;}
.tbl{width:100%;border-collapse:collapse;}
.tbl th{padding:8px 12px;font-size:11px;font-weight:700;color:var(--g400);text-align:left;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid var(--g100);}
.tbl td{padding:10px 12px;font-size:13px;color:var(--g700);border-bottom:1px solid var(--g50);}
.tbl tr:last-child td{border:none;}
.tbl tr:hover td{background:var(--g50);}
.cid{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;color:var(--blue2);background:var(--sky);padding:2px 6px;border-radius:5px;}

/* BADGES */
.badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;}
.b-pending{background:var(--amber-bg);color:var(--amber);}
.b-progress{background:var(--sky);color:var(--blue2);}
.b-resolved{background:var(--green-bg);color:var(--green);}
.b-rejected{background:var(--red-bg);color:var(--red);}

/* PRIORITY */
.prio-h{font-size:10px;font-weight:700;background:var(--red-bg);color:var(--red);padding:2px 7px;border-radius:5px;}
.prio-m{font-size:10px;font-weight:700;background:var(--amber-bg);color:var(--amber);padding:2px 7px;border-radius:5px;}
.prio-l{font-size:10px;font-weight:700;background:var(--green-bg);color:var(--green);padding:2px 7px;border-radius:5px;}

/* BUTTONS */
.btn{padding:7px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;transition:var(--tr);border:none;font-family:var(--font-body);}
.btn-primary{background:var(--blue2);color:#fff;}
.btn-primary:hover{background:var(--navy2);}
.btn-ghost{background:transparent;color:var(--g600);border:1.5px solid var(--g200);}
.btn-ghost:hover{border-color:var(--blue);color:var(--blue);}
.btn-success{background:var(--green-bg);color:var(--green);border:1px solid var(--green-border);}
.btn-success:hover{background:var(--green);color:#fff;}
.btn-danger{background:var(--red-bg);color:var(--red);border:1px solid var(--red-border);}
.btn-sm{padding:5px 10px;font-size:11px;}

/* FORMS */
.form-group{margin-bottom:12px;}
.form-label{display:block;font-size:12px;font-weight:700;color:var(--g600);margin-bottom:5px;}
.form-label.req::after{content:' *';color:var(--red);}
.form-input{width:100%;padding:9px 12px;border:1.5px solid var(--g200);border-radius:9px;font-size:13px;color:var(--g900);background:#fff;transition:var(--tr);}
.form-input:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(59,130,246,.1);}
.form-input::placeholder{color:var(--g300);}
textarea.form-input{resize:vertical;min-height:80px;}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}

/* PROGRESS BARS */
.prog-item{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
.prog-label{font-size:12px;font-weight:600;color:var(--g600);width:100px;flex-shrink:0;}
.prog-track{flex:1;height:6px;background:var(--g100);border-radius:99px;overflow:hidden;}
.prog-fill{height:100%;background:var(--green);border-radius:99px;transition:width .5s;}
.prog-val{font-size:12px;font-weight:700;color:var(--g700);width:36px;text-align:right;}

/* TIMELINE */
.timeline{display:flex;flex-direction:column;gap:0;}
.tl-item{display:flex;gap:12px;}
.tl-left{display:flex;flex-direction:column;align-items:center;}
.tl-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;}
.tl-dot.done{background:var(--green);color:#fff;}
.tl-dot.active{background:var(--blue2);color:#fff;animation:pulse-dot 2s ease-in-out infinite;}
.tl-dot.wait{background:var(--g100);color:var(--g300);border:1.5px solid var(--g200);}
@keyframes pulse-dot{0%,100%{box-shadow:0 0 0 0 rgba(37,99,235,.4);}50%{box-shadow:0 0 0 6px rgba(37,99,235,0);}}
.tl-line{width:2px;flex:1;background:var(--g100);margin:3px auto;}
.tl-body{padding-bottom:16px;flex:1;}
.tl-title{font-size:13px;font-weight:700;color:var(--g900);margin-bottom:2px;}
.tl-desc{font-size:12px;color:var(--g500);}
.tl-time{font-size:11px;color:var(--g300);margin-top:3px;}

/* ACTIVITY */
.act-item{display:flex;align-items:flex-start;gap:11px;padding:9px 0;border-bottom:1px solid var(--g50);}
.act-item:last-child{border:none;}
.act-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:4px;}
.act-text{font-size:12px;color:var(--g600);}
.act-time{font-size:11px;color:var(--g300);margin-top:2px;}

/* CHAT */
.chat-list{display:flex;flex-direction:column;gap:12px;max-height:280px;overflow-y:auto;padding:4px 0;margin-bottom:12px;}
.chat-msg{display:flex;gap:8px;align-items:flex-start;}
.chat-msg.mine{flex-direction:row-reverse;}
.chat-bubble{background:var(--g100);border-radius:0 12px 12px 12px;padding:8px 12px;font-size:12px;color:var(--g700);line-height:1.5;max-width:75%;}
.chat-bubble.mine{background:linear-gradient(135deg,var(--blue2),var(--blue3));color:#fff;border-radius:12px 0 12px 12px;}
.chat-meta{font-size:10px;color:var(--g300);margin-top:3px;}
.chat-meta.mine{text-align:right;}
.chat-input-row{display:flex;gap:8px;}
.chat-in{flex:1;padding:8px 12px;border:1.5px solid var(--g200);border-radius:9px;font-size:13px;}
.chat-in:focus{border-color:var(--blue);}
.chat-send{width:36px;height:36px;border-radius:9px;background:var(--blue2);color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.chat-send:hover{background:var(--navy2);}

/* STEP BAR */
.step-bar{display:flex;align-items:center;gap:0;}
.step-item{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--g300);}
.step-item.active{color:var(--blue2);}
.step-item.done{color:var(--green);}
.step-num{width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;background:var(--g100);color:var(--g300);}
.step-item.active .step-num{background:var(--blue2);color:#fff;}
.step-item.done .step-num{background:var(--green);color:#fff;}
.step-sep{flex:1;height:2px;background:var(--g200);margin:0 8px;}

/* CAT GRID */
.cat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.cat-card{border:1.5px solid var(--g200);border-radius:10px;padding:12px;cursor:pointer;transition:var(--tr);text-align:center;}
.cat-card:hover{border-color:var(--blue);background:var(--sky);}
.cat-card.picked{border-color:var(--blue2);background:var(--sky);box-shadow:0 0 0 3px rgba(37,99,235,.1);}
.cat-card-icon{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;margin:0 auto 7px;}
.cat-card-name{font-size:12px;font-weight:700;color:var(--g700);}

/* MAP MOCK */
.map-mock{background:linear-gradient(135deg,var(--sky),var(--g100));border:1.5px solid var(--sky2);border-radius:12px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:600;color:var(--blue2);min-height:100px;}

/* UPLOAD ZONE */
.upload-zone{border:2px dashed var(--g200);border-radius:12px;padding:20px;text-align:center;cursor:pointer;transition:var(--tr);}
.upload-zone:hover{border-color:var(--blue);background:var(--sky);}
.upload-icon{width:38px;height:38px;border-radius:10px;background:var(--sky);display:flex;align-items:center;justify-content:center;margin:0 auto 8px;}
.upload-title{font-size:13px;font-weight:700;color:var(--g700);}
.upload-sub{font-size:11px;color:var(--g400);margin-top:3px;}

/* TD USER */
.td-user{display:flex;align-items:center;gap:7px;}
.td-av{width:24px;height:24px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:#fff;}

/* PAGINATION */
.pg-row{display:flex;align-items:center;justify-content:space-between;padding:12px 0 0;border-top:1px solid var(--g100);margin-top:8px;}
.pg-info{font-size:12px;color:var(--g400);}
.pg-btns{display:flex;gap:5px;}

/* STAR RATING */
.star-row{display:flex;gap:4px;}
.star{font-size:22px;color:var(--g200);cursor:pointer;transition:color .1s;}
.star.on{color:#F59E0B;}
.star:hover{color:#FCD34D;}

/* ── PUBLIC / GENERAL PORTAL ── */
.pub-wrap{height:calc(100vh - 40px);margin-top:40px;display:flex;flex-direction:column;}
.gnav{position:sticky;top:0;z-index:900;height:68px;background:rgba(255,255,255,.95);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,.6);box-shadow:0 2px 20px rgba(13,21,37,.06);display:flex;align-items:center;padding:0 40px;gap:16px;}
.gnav-logo{display:flex;align-items:center;gap:10px;cursor:pointer;}
.gnav-logo-mark{width:40px;height:40px;background:linear-gradient(135deg,var(--i2),var(--t2));border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(45,27,139,.3);}
.gnav-brand{font-family:'Sora',sans-serif;font-size:15px;font-weight:800;color:var(--i1);letter-spacing:-.03em;}
.gnav-brand span{color:var(--t2);}
.gnav-links{display:flex;gap:2px;margin-left:12px;}
.gnav-link{padding:7px 14px;font-size:13px;font-weight:600;color:var(--g500);border-radius:9px;cursor:pointer;transition:var(--tr);position:relative;background:none;border:none;}
.gnav-link:hover{color:var(--i2);background:rgba(61,45,184,.06);}
.gnav-link.gnav-act{color:var(--i2);font-weight:700;}
.gnav-link.gnav-act::after{content:'';position:absolute;bottom:2px;left:14px;right:14px;height:2px;background:linear-gradient(90deg,var(--i3),var(--t2));border-radius:99px;}
.gnav-right{margin-left:auto;display:flex;gap:10px;align-items:center;}
.gnav-pill{font-size:11px;font-weight:700;color:var(--g400);background:var(--g100);padding:4px 10px;border-radius:99px;margin-right:4px;}
.gnav-btn-ghost{padding:8px 18px;font-size:13px;font-weight:700;color:var(--g700);background:transparent;border:1.5px solid var(--g200);border-radius:9px;cursor:pointer;transition:var(--tr);}
.gnav-btn-ghost:hover{border-color:var(--i3);color:var(--i2);}
.gnav-btn-solid{padding:8px 20px;font-size:13px;font-weight:700;color:#fff;background:linear-gradient(135deg,var(--i2),var(--t2));border:none;border-radius:9px;cursor:pointer;transition:var(--tr);box-shadow:0 4px 14px rgba(45,27,139,.3);}
.gnav-btn-solid:hover{box-shadow:0 6px 20px rgba(45,27,139,.4);transform:translateY(-1px);}
.pub-scroll{flex:1;overflow-y:auto;}
.pub-page{display:none;}
.pub-page.active{display:block;}

/* HERO */
.hero{position:relative;overflow:hidden;min-height:620px;display:flex;align-items:center;}
.hero-bg{position:absolute;inset:0;background:linear-gradient(135deg,var(--i1) 0%,var(--i2) 35%,var(--t1) 70%,#0D2B3E 100%);}
.hero-blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:.35;}
.hero-blob.b1{width:500px;height:500px;background:radial-gradient(circle,var(--i3),transparent 70%);top:-100px;left:-100px;animation:float 8s ease-in-out infinite;}
.hero-blob.b2{width:400px;height:400px;background:radial-gradient(circle,var(--t2),transparent 70%);bottom:-80px;right:10%;animation:float 8s ease-in-out infinite;animation-delay:-3s;}
.hero-blob.b3{width:300px;height:300px;background:radial-gradient(circle,#7C3AED,transparent 70%);top:30%;right:30%;animation:float 8s ease-in-out infinite;animation-delay:-5s;}
@keyframes float{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-30px) scale(1.05);}}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:60px 60px;}
.hero-inner{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:80px 40px;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;width:100%;}
.hero-eyebrow{display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(4px);color:rgba(255,255,255,.75);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:5px 14px;border-radius:99px;margin-bottom:20px;}
.hero-eyebrow-dot{width:6px;height:6px;border-radius:50%;background:var(--t3);animation:pulse 2s ease-in-out infinite;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}
.hero-h1{font-family:'Sora',sans-serif;font-size:52px;font-weight:800;color:#fff;line-height:1.08;letter-spacing:-.05em;margin-bottom:18px;}
.hero-h1 .hl{background:linear-gradient(90deg,#67E8F9,#A5B4FC);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.hero-h1 .hl2{background:linear-gradient(90deg,#FB923C,#F472B6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.hero-sub{font-size:15px;color:rgba(255,255,255,.6);line-height:1.75;margin-bottom:30px;max-width:430px;}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:36px;}
.hbtn-primary{padding:13px 28px;background:#fff;color:var(--i2);border-radius:10px;font-size:14px;font-weight:800;font-family:'Sora',sans-serif;border:none;cursor:pointer;transition:var(--tr);box-shadow:0 4px 16px rgba(0,0,0,.2);}
.hbtn-primary:hover{background:var(--off-white);transform:translateY(-1px);}
.hbtn-ghost{padding:13px 28px;background:rgba(255,255,255,.08);backdrop-filter:blur(4px);color:rgba(255,255,255,.85);border:1.5px solid rgba(255,255,255,.2);border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;transition:var(--tr);}
.hbtn-ghost:hover{background:rgba(255,255,255,.15);}
.trust-bar{display:flex;align-items:center;gap:12px;}
.trust-avs{display:flex;}
.tav{width:28px;height:28px;border-radius:50%;border:2px solid rgba(255,255,255,.4);margin-left:-8px;font-size:9px;font-weight:700;color:#fff;display:flex;align-items:center;justify-content:center;}
.tav:first-child{margin-left:0;}
.trust-text{font-size:12px;color:rgba(255,255,255,.5);}
.trust-text strong{color:rgba(255,255,255,.85);}
.hero-right{display:flex;flex-direction:column;gap:14px;}
.hero-glass{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:22px;backdrop-filter:blur(10px);}
.hg-label{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.35);margin-bottom:14px;}
.hg-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.hg-stat{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:14px;text-align:center;}
.hg-val{font-family:'Sora',sans-serif;font-size:28px;font-weight:800;color:#fff;letter-spacing:-.03em;}
.hg-lbl{font-size:11px;color:rgba(255,255,255,.4);margin-top:3px;}
.hero-chat-preview{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:16px;}
.hcp-title{font-size:11px;font-weight:700;color:rgba(255,255,255,.35);text-transform:uppercase;letter-spacing:.08em;margin-bottom:12px;}
.hcp-msg{display:flex;gap:9px;align-items:flex-start;margin-bottom:9px;}
.hcp-av{width:24px;height:24px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;color:#fff;flex-shrink:0;}
.hcp-bubble{background:rgba(255,255,255,.1);border-radius:0 10px 10px 10px;padding:7px 11px;font-size:11px;color:rgba(255,255,255,.7);line-height:1.5;}
.hcp-bubble.mine{background:linear-gradient(135deg,rgba(22,168,212,.4),rgba(61,45,184,.4));border-radius:10px 0 10px 10px;color:#fff;}
.hcp-status{display:inline-flex;align-items:center;gap:5px;background:rgba(14,164,114,.15);border:1px solid rgba(14,164,114,.3);border-radius:99px;padding:3px 10px;font-size:10px;font-weight:700;color:#4ADE80;margin-top:10px;}

/* TICKER */
.ticker-strip{background:linear-gradient(90deg,var(--i2),var(--t1));padding:12px 0;overflow:hidden;}
.ticker-inner{display:flex;gap:48px;animation:ticker 30s linear infinite;white-space:nowrap;}
.ticker-item{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:rgba(255,255,255,.75);}
.ticker-sep{color:rgba(255,255,255,.2);}
@keyframes ticker{from{transform:translateX(0);}to{transform:translateX(-50%);}}

/* SECTION WRAPPERS */
.sec-wrap{padding:80px 40px;}
.sec-inner{max-width:1100px;margin:0 auto;}
.sec-eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--t2);background:rgba(10,61,82,.07);padding:4px 12px;border-radius:99px;margin-bottom:14px;border:1px solid rgba(10,61,82,.12);}
.sec-title{font-family:'Sora',sans-serif;font-size:34px;font-weight:800;color:var(--g900);letter-spacing:-.04em;line-height:1.2;margin-bottom:10px;}
.sec-title em{font-style:normal;background:linear-gradient(90deg,var(--i2),var(--t2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.sec-sub{font-size:15px;color:var(--g400);line-height:1.7;max-width:520px;}
.sec-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:36px;flex-wrap:wrap;gap:14px;}

/* SERVICE CARDS */
.svc-grid-new{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
.svc-card-new{position:relative;border-radius:var(--rl);overflow:hidden;cursor:pointer;height:200px;display:flex;flex-direction:column;justify-content:flex-end;transition:var(--tr);}
.svc-card-new:hover{transform:translateY(-4px);box-shadow:var(--sh-xl);}
.svc-grid-new .svc-card-new:first-child{grid-column:span 2;height:240px;}
.svc-gradient{position:absolute;inset:0;}
.svc-content{position:relative;z-index:1;padding:20px;}
.svc-badge{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:3px 9px;font-size:10px;font-weight:700;color:#fff;letter-spacing:.05em;text-transform:uppercase;margin-bottom:8px;}
.svc-title{font-family:'Sora',sans-serif;font-size:18px;font-weight:800;color:#fff;margin-bottom:5px;letter-spacing:-.02em;}
.svc-desc{font-size:12px;color:rgba(255,255,255,.7);line-height:1.5;}
.svc-arrow{position:absolute;top:16px;right:16px;z-index:1;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;transition:var(--tr);}
.svc-card-new:hover .svc-arrow{background:rgba(255,255,255,.25);transform:translate(2px,-2px);}
.svc-water .svc-gradient{background:linear-gradient(160deg,#0369A1,#0EA5E9,#38BDF8);}
.svc-elec .svc-gradient{background:linear-gradient(160deg,#A16207,#CA8A04,#FACC15);}
.svc-road .svc-gradient{background:linear-gradient(160deg,#065F46,#059669,#34D399);}
.svc-san .svc-gradient{background:linear-gradient(160deg,#831843,#BE185D,#F472B6);}
.svc-light .svc-gradient{background:linear-gradient(160deg,#4338CA,#6D28D9,#A78BFA);}
.svc-other .svc-gradient{background:linear-gradient(160deg,var(--i1),var(--i2),var(--i3));}

/* PROCESS */
.process-bg{background:linear-gradient(135deg,var(--g900) 0%,var(--i1) 50%,var(--t1) 100%);padding:80px 40px;position:relative;overflow:hidden;}
.process-bg::before{content:'';position:absolute;inset:0;background-image:radial-gradient(circle at 20% 50%,rgba(61,45,184,.3) 0%,transparent 50%),radial-gradient(circle at 80% 50%,rgba(14,107,138,.3) 0%,transparent 50%);}
.process-inner{max-width:1000px;margin:0 auto;position:relative;z-index:1;}
.process-title{font-family:'Sora',sans-serif;font-size:34px;font-weight:800;color:#fff;text-align:center;margin-bottom:8px;letter-spacing:-.03em;}
.process-sub{font-size:15px;color:rgba(255,255,255,.5);text-align:center;margin-bottom:56px;}
.process-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:0;position:relative;}
.process-connector{position:absolute;top:32px;left:12.5%;right:12.5%;height:2px;background:linear-gradient(90deg,rgba(255,255,255,.1),rgba(22,168,212,.5),rgba(255,255,255,.1));}
.process-step{text-align:center;padding:0 16px;}
.ps-circle{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;position:relative;z-index:1;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.15);}
.ps-icon{font-size:22px;}
.ps-title{font-family:'Sora',sans-serif;font-size:15px;font-weight:700;color:#fff;margin-bottom:8px;}
.ps-desc{font-size:12px;color:rgba(255,255,255,.5);line-height:1.65;}

/* STAT STRIP */
.stat-strip{background:#fff;padding:56px 40px;border-top:1px solid var(--g100);border-bottom:1px solid var(--g100);}
.stat-strip-inner{max-width:1000px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:0;}
.ss-item{text-align:center;padding:0 20px;position:relative;}
.ss-item+.ss-item::before{content:'';position:absolute;left:0;top:10%;bottom:10%;width:1px;background:var(--g200);}
.ss-num{font-family:'Sora',sans-serif;font-size:42px;font-weight:800;letter-spacing:-.04em;margin-bottom:6px;}
.ss-num.c1{background:linear-gradient(135deg,var(--i2),var(--i3));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.ss-num.c2{background:linear-gradient(135deg,var(--t2),var(--t3));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.ss-num.c3{background:linear-gradient(135deg,var(--green),#06B6D4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.ss-num.c4{background:linear-gradient(135deg,var(--a1),#F59E0B);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.ss-lbl{font-size:13px;font-weight:600;color:var(--g500);}
.ss-trend{font-size:11px;color:var(--green);font-weight:600;margin-top:4px;}

/* NOTICES */
.notices-layout{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
.notice-featured{background:linear-gradient(135deg,var(--i1),var(--t1));border-radius:var(--rl);padding:28px;color:#fff;position:relative;overflow:hidden;grid-row:span 2;}
.notice-featured::before{content:'';position:absolute;inset:0;background-image:radial-gradient(circle at 80% 20%,rgba(22,168,212,.3),transparent 60%);}
.nf-tag{display:inline-flex;align-items:center;gap:5px;background:rgba(220,38,38,.3);border:1px solid rgba(220,38,38,.5);color:#FCA5A5;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:3px 9px;border-radius:99px;margin-bottom:16px;}
.nf-title{font-family:'Sora',sans-serif;font-size:22px;font-weight:800;color:#fff;line-height:1.3;margin-bottom:10px;letter-spacing:-.02em;position:relative;z-index:1;}
.nf-body{font-size:13px;color:rgba(255,255,255,.65);line-height:1.7;margin-bottom:16px;position:relative;z-index:1;}
.nf-date{font-size:11px;color:rgba(255,255,255,.4);display:flex;align-items:center;gap:5px;}
.notice-small{background:#fff;border:1px solid var(--g200);border-radius:var(--rr);padding:18px;transition:var(--tr);}
.notice-small:hover{box-shadow:var(--sh-md);border-color:transparent;}
.ns-tag{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:2px 8px;border-radius:99px;margin-bottom:9px;display:inline-block;}
.ns-tag.info{background:rgba(14,107,138,.1);color:var(--t2);}
.ns-tag.update{background:rgba(14,164,114,.1);color:var(--green);}
.ns-tag.warn{background:rgba(249,115,22,.1);color:var(--a1);}
.ns-title{font-family:'Sora',sans-serif;font-size:14px;font-weight:700;color:var(--g900);margin-bottom:5px;line-height:1.4;}
.ns-body{font-size:12px;color:var(--g500);line-height:1.6;}
.ns-date{font-size:11px;color:var(--g300);margin-top:8px;}

/* TESTIMONIALS */
.testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:40px;}
.testi-card{background:#fff;border:1px solid var(--g200);border-radius:var(--rl);padding:24px;transition:var(--tr);}
.testi-card:hover{box-shadow:var(--sh-md);border-color:transparent;transform:translateY(-3px);}
.tc-stars{color:#F59E0B;font-size:14px;letter-spacing:2px;margin-bottom:12px;}
.tc-quote{font-size:14px;color:var(--g600);line-height:1.75;margin-bottom:18px;font-style:italic;}
.tc-user{display:flex;align-items:center;gap:11px;}
.tc-av{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;font-family:'Sora',sans-serif;color:#fff;}
.tc-name{font-size:13px;font-weight:700;color:var(--g900);}
.tc-role{font-size:11px;color:var(--g400);}

/* CTA */
.cta-section{padding:80px 40px;background:linear-gradient(135deg,var(--i1) 0%,var(--i2) 40%,var(--t1) 100%);position:relative;overflow:hidden;text-align:center;}
.cta-section::before{content:'';position:absolute;inset:0;background-image:radial-gradient(circle at 30% 50%,rgba(61,45,184,.4),transparent 60%),radial-gradient(circle at 70% 50%,rgba(14,107,138,.4),transparent 60%);}
.cta-inner{position:relative;z-index:1;max-width:600px;margin:0 auto;}
.cta-h{font-family:'Sora',sans-serif;font-size:38px;font-weight:800;color:#fff;letter-spacing:-.04em;margin-bottom:14px;line-height:1.2;}
.cta-h em{font-style:normal;background:linear-gradient(90deg,#67E8F9,#A5B4FC);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.cta-sub{font-size:15px;color:rgba(255,255,255,.6);line-height:1.7;margin-bottom:32px;}
.cta-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
.cta-btn-p{padding:14px 32px;background:#fff;color:var(--i2);border-radius:10px;font-size:14px;font-weight:800;font-family:'Sora',sans-serif;border:none;cursor:pointer;box-shadow:0 4px 20px rgba(0,0,0,.25);transition:var(--tr);}
.cta-btn-p:hover{background:var(--off-white);transform:translateY(-2px);}
.cta-btn-g{padding:14px 32px;background:rgba(255,255,255,.08);backdrop-filter:blur(4px);color:rgba(255,255,255,.85);border:1.5px solid rgba(255,255,255,.2);border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;transition:var(--tr);}
.cta-btn-g:hover{background:rgba(255,255,255,.15);}

/* FOOTER */
.footer{background:var(--g900);padding:60px 40px 30px;}
.footer-top{display:grid;grid-template-columns:1.8fr 1fr 1fr 1fr;gap:40px;padding-bottom:40px;border-bottom:1px solid rgba(255,255,255,.06);margin-bottom:28px;}
.footer-brand-name{font-family:'Sora',sans-serif;font-size:16px;font-weight:800;color:#fff;letter-spacing:-.02em;margin-bottom:10px;display:flex;align-items:center;gap:9px;}
.footer-brand-mark{width:32px;height:32px;background:linear-gradient(135deg,var(--i3),var(--t2));border-radius:9px;display:flex;align-items:center;justify-content:center;}
.footer-brand-desc{font-size:13px;color:rgba(255,255,255,.35);line-height:1.7;max-width:230px;}
.footer-col-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:rgba(255,255,255,.35);margin-bottom:16px;}
.footer-lnk{font-size:13px;color:rgba(255,255,255,.45);cursor:pointer;transition:color .15s;display:block;margin-bottom:10px;background:none;border:none;text-align:left;}
.footer-lnk:hover{color:#fff;}
.footer-bottom{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;}
.footer-copy{font-size:12px;color:rgba(255,255,255,.25);}
.footer-socials{display:flex;gap:8px;}
.fsoc-btn{width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:var(--tr);}
.fsoc-btn:hover{background:rgba(255,255,255,.12);}

/* INNER HERO */
.inner-hero{padding:64px 40px;background:linear-gradient(135deg,var(--i1),var(--t1));text-align:center;position:relative;overflow:hidden;}
.inner-hero::before{content:'';position:absolute;inset:0;background-image:radial-gradient(circle at 50% 0%,rgba(61,45,184,.5),transparent 70%);}
.ih-tag{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);color:rgba(255,255,255,.75);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:4px 12px;border-radius:99px;margin-bottom:14px;}
.ih-title{font-family:'Sora',sans-serif;font-size:36px;font-weight:800;color:#fff;letter-spacing:-.04em;margin-bottom:10px;position:relative;z-index:1;}
.ih-sub{font-size:15px;color:rgba(255,255,255,.55);max-width:500px;margin:0 auto;line-height:1.7;position:relative;z-index:1;}

/* AUTH */
.auth-wrap{min-height:60vh;display:flex;align-items:center;justify-content:center;padding:36px 16px;background:var(--g50);}
.auth-card{background:#fff;border:1px solid var(--g200);border-radius:var(--rxl);padding:36px;width:100%;max-width:420px;box-shadow:var(--sh-lg);position:relative;overflow:hidden;}
.auth-glow{position:absolute;top:-60px;right:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(61,45,184,.12),transparent 70%);}
.auth-logo{display:flex;align-items:center;gap:10px;margin-bottom:24px;}
.auth-logo-mark{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,var(--i2),var(--t2));display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(45,27,139,.3);}
.auth-h{font-family:'Sora',sans-serif;font-size:22px;font-weight:800;color:var(--g900);letter-spacing:-.03em;margin-bottom:4px;}
.auth-sub{font-size:13px;color:var(--g400);margin-bottom:24px;}
.auth-foot{text-align:center;font-size:13px;color:var(--g500);margin-top:14px;}
.auth-foot-link{color:var(--i2);font-weight:700;cursor:pointer;background:none;border:none;font-family:inherit;font-size:inherit;}
.sbtn{width:100%;padding:11px;border-radius:9px;font-size:14px;font-weight:800;font-family:'Sora',sans-serif;color:#fff;background:linear-gradient(135deg,var(--i2),var(--t2));border:none;cursor:pointer;transition:var(--tr);box-shadow:0 4px 14px rgba(45,27,139,.25);margin-top:4px;}
.sbtn:hover{box-shadow:0 6px 20px rgba(45,27,139,.4);transform:translateY(-1px);}

/* GUIDE */
.guide-list{display:flex;flex-direction:column;gap:12px;max-width:800px;margin:0 auto;}
.guide-item{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid var(--g100);border-radius:12px;padding:16px;}
.guide-num{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--i2),var(--t2));color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 3px 10px rgba(45,27,139,.3);}
.guide-title{font-size:14px;font-weight:700;color:var(--g900);margin-bottom:4px;}
.guide-desc{font-size:13px;color:var(--g500);line-height:1.6;}

/* FAQ */
.faq-list{display:flex;flex-direction:column;gap:10px;max-width:720px;margin:28px auto 0;}
.faq-item{background:#fff;border:1px solid var(--g200);border-radius:11px;overflow:hidden;}
.faq-q{padding:16px 20px;font-size:14px;font-weight:700;color:var(--g700);cursor:pointer;display:flex;justify-content:space-between;align-items:center;}
.faq-q:hover{background:var(--g50);}
.faq-chev{font-size:12px;color:var(--g400);transition:transform .2s;}
.faq-a{padding:0 20px;max-height:0;overflow:hidden;transition:max-height .3s,padding .3s;font-size:13px;color:var(--g500);line-height:1.7;}
.faq-open .faq-a{max-height:200px;padding:0 20px 16px;}
.faq-open .faq-chev{transform:rotate(180deg);}

/* CONTACT */
.contact-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:24px;max-width:900px;margin:0 auto;}
.contact-card{background:#fff;border:1px solid var(--g200);border-radius:var(--rl);padding:22px;transition:var(--tr);}
.contact-card:hover{box-shadow:var(--sh-md);}
.cc-icon{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:14px;}
.cc-label{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--g400);margin-bottom:6px;}
.cc-value{font-size:14px;font-weight:700;color:var(--i2);}
.cc-sub{font-size:12px;color:var(--g400);margin-top:3px;}
`;

// Inject styles

export default GLOBAL_CSS;
