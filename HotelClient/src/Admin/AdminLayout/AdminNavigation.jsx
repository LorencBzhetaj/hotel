import { memo, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  {
    to: "/admin/dashboard", label: "Dashboard",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>,
  },
  {
    to: "/admin/bookings", label: "Bookings",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"/></svg>,
  },
  {
    to: "/admin/dhomat", label: "Rooms",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
];

const AdminNavigation = memo(function AdminNavigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        .adm-sidebar {
          width: 232px; flex-shrink: 0;
          background: #0f1117;
          height: 100vh; position: sticky; top: 0;
          display: flex; flex-direction: column;
          overflow: hidden;
        }
        .adm-sidebar-head {
          padding: 22px 20px 18px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          flex-shrink: 0;
        }
        .adm-logo-link {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none;
        }
        .adm-logo-mark {
          width: 32px; height: 32px; background: #b45309;
          border-radius: 8px; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: background .15s;
        }
        .adm-logo-link:hover .adm-logo-mark { background: #92400e; }
        .adm-logo-text { font-size: 16px; font-weight: 800; color: #fff; letter-spacing: -.02em; }
        .adm-logo-text span { color: #f59e0b; }
        .adm-sidebar-body {
          flex: 1; overflow-y: auto; padding: 16px 12px;
          scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.08) transparent;
        }
        .adm-section-label {
          font-size: 10px; font-weight: 700; letter-spacing: .15em;
          text-transform: uppercase; color: rgba(255,255,255,0.2);
          padding: 0 8px; margin-bottom: 8px; display: block;
        }
        .adm-nav { display: flex; flex-direction: column; gap: 2px; }
        .adm-nav-link {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 10px; border-radius: 8px;
          font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,0.45);
          text-decoration: none; transition: all .15s;
          position: relative;
        }
        .adm-nav-link:hover { color: rgba(255,255,255,0.85); background: rgba(255,255,255,0.05); }
        .adm-nav-link.active {
          color: #fbbf24; background: rgba(245,158,11,0.12);
          font-weight: 600;
        }
        .adm-nav-link.active::before {
          content: ''; position: absolute; left: 0; top: 50%;
          transform: translateY(-50%); width: 3px; height: 18px;
          background: #f59e0b; border-radius: 0 3px 3px 0;
        }
        .adm-nav-dot { margin-left: auto; width: 5px; height: 5px; border-radius: 50%; background: #f59e0b; flex-shrink: 0; }
        .adm-sidebar-foot {
          padding: 12px; border-top: 1px solid rgba(255,255,255,0.06);
          flex-shrink: 0;
        }
        .adm-view-site {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 8px;
          font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,0.35);
          text-decoration: none; transition: all .15s; margin-bottom: 4px;
        }
        .adm-view-site:hover { color: rgba(255,255,255,0.7); background: rgba(255,255,255,0.04); }
        .adm-logout-link {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 8px;
          font-size: 13px; font-weight: 500; color: rgba(239,68,68,0.6);
          text-decoration: none; transition: all .15s;
        }
        .adm-logout-link:hover { background: rgba(239,68,68,0.08); color: #f87171; }

        /* Mobile top bar */
        .adm-mobile-bar {
          display: none;
          position: sticky; top: 0; z-index: 50;
          background: #0f1117;
          padding: 0 16px;
          height: 56px;
          align-items: center; justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .adm-mobile-logo {
          display: flex; align-items: center; gap: 8px;
          text-decoration: none;
        }
        .adm-mobile-mark {
          width: 28px; height: 28px; background: #b45309;
          border-radius: 7px; display: flex; align-items: center; justify-content: center;
        }
        .adm-mobile-title { font-size: 15px; font-weight: 800; color: #fff; letter-spacing: -.02em; }
        .adm-mobile-title span { color: #f59e0b; }
        .adm-mobile-hamburger {
          display: flex; flex-direction: column; justify-content: center;
          align-items: center; width: 36px; height: 36px;
          border-radius: 8px; border: 1px solid rgba(255,255,255,0.12);
          background: transparent; cursor: pointer; gap: 5px; padding: 0;
        }
        .adm-mobile-hamburger span {
          display: block; width: 16px; height: 1.5px;
          background: rgba(255,255,255,0.7); border-radius: 2px;
          transition: transform .25s, opacity .2s;
        }
        .adm-mobile-hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .adm-mobile-hamburger.open span:nth-child(2) { opacity: 0; }
        .adm-mobile-hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
        .adm-mobile-drawer {
          display: none; position: fixed; top: 56px; left: 0; right: 0; bottom: 0;
          background: #0f1117; z-index: 49;
          flex-direction: column; padding: 16px 12px;
          overflow-y: auto; animation: admSlide .2s ease;
        }
        .adm-mobile-drawer.open { display: flex; }
        @keyframes admSlide {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .adm-sidebar { display: none; }
          .adm-mobile-bar { display: flex; }
        }
      `}</style>

      {/* ── Desktop sidebar ── */}
      <aside className="adm-sidebar">
        <div className="adm-sidebar-head">
          <Link to="/admin/dashboard" className="adm-logo-link">
            <div className="adm-logo-mark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <span className="adm-logo-text">Lux<span>Stay</span></span>
          </Link>
        </div>

        <div className="adm-sidebar-body">
          <span className="adm-section-label">Management</span>
          <nav className="adm-nav">
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to} className={`adm-nav-link${isActive(link.to) ? " active" : ""}`}>
                {link.icon}
                {link.label}
                {isActive(link.to) && <span className="adm-nav-dot" />}
              </Link>
            ))}
          </nav>
        </div>

        <div className="adm-sidebar-foot">
          <Link to="/" className="adm-view-site">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
            </svg>
            View Website
          </Link>
          <Link to="/admin/logout" className="adm-logout-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Logout
          </Link>
        </div>
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="adm-mobile-bar">
        <Link to="/admin/dashboard" className="adm-mobile-logo">
          <div className="adm-mobile-mark">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <span className="adm-mobile-title">Lux<span>Stay</span></span>
        </Link>
        <button
          className={`adm-mobile-hamburger${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div className={`adm-mobile-drawer${mobileOpen ? " open" : ""}`}>
        <span className="adm-section-label" style={{ marginBottom: 12 }}>Management</span>
        {NAV_LINKS.map(link => (
          <Link key={link.to} to={link.to} className={`adm-nav-link${isActive(link.to) ? " active" : ""}`} style={{ fontSize: 15, padding: "13px 12px" }}>
            {link.icon}
            {link.label}
          </Link>
        ))}
        <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Link to="/" className="adm-view-site">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
            </svg>
            View Website
          </Link>
          <Link to="/admin/logout" className="adm-logout-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Logout
          </Link>
        </div>
      </div>
    </>
  );
});

export default AdminNavigation;
