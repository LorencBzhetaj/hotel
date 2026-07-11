import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { translations } from "../Shared/translations";

export default function Navigation() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");

  useEffect(() => {
    const handler = (e) => setLang(e.detail);
    window.addEventListener("langchange", handler);
    return () => window.removeEventListener("langchange", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const t = translations[lang];

  const toggleLang = () => {
    const next = lang === "en" ? "sq" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
    window.dispatchEvent(new CustomEvent("langchange", { detail: next }));
  };

  const links = [
    { to: "/",        label: t.nav_home },
    { to: "/rooms",   label: t.nav_rooms },
    { to: "/about",   label: t.nav_about },
    { to: "/contact", label: t.nav_contact },
  ];

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <>
      <style>{`
        .nav-root {
          position: sticky; top: 0; z-index: 50;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid #f0ede8;
          transition: box-shadow .2s, border-color .2s;
        }
        .nav-root.scrolled {
          box-shadow: 0 1px 24px rgba(0,0,0,0.07);
          border-color: #e8e3dc;
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 0 32px;
          height: 64px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px;
        }
        .nav-logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none; flex-shrink: 0;
        }
        .nav-logo-mark {
          width: 34px; height: 34px; background: #b45309;
          border-radius: 8px; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: background .15s;
        }
        .nav-logo:hover .nav-logo-mark { background: #92400e; }
        .nav-logo-text {
          font-size: 17px; font-weight: 800; color: #111827;
          letter-spacing: -.02em;
        }
        .nav-logo-text span { color: #b45309; }
        .nav-links {
          display: flex; align-items: center; gap: 2px;
          list-style: none; margin: 0; padding: 0; flex: 1; justify-content: center;
        }
        .nav-links a {
          display: block; padding: 7px 15px; border-radius: 8px;
          font-size: 13.5px; font-weight: 500; color: #6b7280;
          text-decoration: none; transition: color .15s, background .15s;
          white-space: nowrap; position: relative;
        }
        .nav-links a:hover { color: #111827; background: #f9f7f4; }
        .nav-links a.active { color: #b45309; background: #fef3e2; font-weight: 600; }
        .nav-links a.active::after {
          content: ''; position: absolute; bottom: 3px; left: 50%;
          transform: translateX(-50%); width: 14px; height: 2px;
          background: #b45309; border-radius: 2px;
        }
        .nav-actions {
          display: flex; align-items: center; gap: 8px; flex-shrink: 0;
        }
        .nav-lang-btn {
          display: flex; align-items: center; gap: 5px;
          padding: 6px 11px; border-radius: 7px;
          border: 1px solid #e5e0d8; font-size: 12px; font-weight: 600;
          color: #6b7280; background: #fff; cursor: pointer;
          transition: all .15s; font-family: inherit;
        }
        .nav-lang-btn:hover { border-color: #b45309; color: #b45309; }
        .nav-phone {
          font-size: 12.5px; font-weight: 500; color: #9ca3af;
          text-decoration: none; padding: 4px 6px; transition: color .15s;
          white-space: nowrap;
        }
        .nav-phone:hover { color: #b45309; }
        .nav-book-btn {
          background: #111827; color: #fff;
          padding: 9px 20px; border-radius: 8px;
          font-size: 13px; font-weight: 600;
          text-decoration: none; white-space: nowrap;
          transition: background .15s, transform .1s; display: inline-block;
        }
        .nav-book-btn:hover { background: #1f2937; transform: translateY(-1px); }
        .nav-hamburger {
          display: none; flex-direction: column; justify-content: center;
          align-items: center; width: 40px; height: 40px;
          border-radius: 9px; border: 1px solid #e5e0d8;
          background: #fff; cursor: pointer; gap: 5.5px;
          padding: 0; flex-shrink: 0; transition: border-color .15s;
        }
        .nav-hamburger:hover { border-color: #b45309; }
        .nav-hamburger span {
          display: block; width: 18px; height: 1.5px;
          background: #374151; border-radius: 2px;
          transition: transform .25s, opacity .2s; transform-origin: center;
        }
        .nav-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .nav-hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .nav-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
        .nav-mobile-drawer {
          display: none; position: fixed; top: 64px; left: 0; right: 0;
          background: rgba(255,255,255,0.98); backdrop-filter: blur(16px);
          border-bottom: 1px solid #f0ede8;
          padding: 10px 16px 18px; flex-direction: column; gap: 3px;
          animation: navSlideDown .2s ease;
          box-shadow: 0 8px 32px rgba(0,0,0,0.08); z-index: 49;
        }
        .nav-mobile-drawer.open { display: flex; }
        @keyframes navSlideDown {
          from { opacity:0; transform:translateY(-8px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .nav-mobile-link {
          display: flex; align-items: center; padding: 12px 14px;
          border-radius: 10px; font-size: 15px; font-weight: 500;
          color: #374151; text-decoration: none;
          transition: background .15s, color .15s;
        }
        .nav-mobile-link:hover { background: #f9f7f4; }
        .nav-mobile-link.active { background: #fef3e2; color: #b45309; font-weight: 600; }
        .nav-mobile-divider { height: 1px; background: #f3f0ea; margin: 6px 0; }
        .nav-mobile-bottom {
          display: flex; align-items: center; gap: 10px; padding-top: 2px;
        }
        .nav-mobile-lang {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px; border-radius: 8px;
          border: 1px solid #e5e0d8; background: #fff;
          font-size: 12.5px; font-weight: 600; color: #6b7280;
          cursor: pointer; font-family: inherit; flex: 1;
          transition: border-color .15s, color .15s;
        }
        .nav-mobile-lang:hover { border-color: #b45309; color: #b45309; }
        .nav-mobile-book {
          display: block; background: #111827; color: #fff;
          padding: 11px 20px; border-radius: 8px;
          font-size: 14px; font-weight: 600;
          text-decoration: none; text-align: center; flex: 2;
          transition: background .15s;
        }
        .nav-mobile-book:hover { background: #1f2937; }
        @media (max-width: 900px) {
          .nav-links, .nav-actions { display: none; }
          .nav-hamburger { display: flex; }
          .nav-inner { padding: 0 20px; }
        }
        @media (max-width: 480px) {
          .nav-inner { padding: 0 16px; }
        }
      `}</style>

      <nav className={`nav-root${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-mark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <span className="nav-logo-text">Lux<span>Stay</span></span>
          </Link>

          <ul className="nav-links">
            {links.map(link => (
              <li key={link.to}>
                <Link to={link.to} className={isActive(link.to) ? "active" : ""}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="nav-lang-btn" onClick={toggleLang}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              {lang === "en" ? "SQ" : "EN"}
            </button>
            <a href="tel:+355697536334" className="nav-phone">+355 69 753 6334</a>
            <Link to="/rooms" className="nav-book-btn">{t.nav_cta}</Link>
          </div>

          <button
            className={`nav-hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`nav-mobile-drawer${menuOpen ? " open" : ""}`}>
        {links.map(link => (
          <Link key={link.to} to={link.to} className={`nav-mobile-link${isActive(link.to) ? " active" : ""}`}>
            {link.label}
          </Link>
        ))}
        <div className="nav-mobile-divider" />
        <div className="nav-mobile-bottom">
          <button className="nav-mobile-lang" onClick={toggleLang}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            {lang === "en" ? "Shqip (AL)" : "English"}
          </button>
          <Link to="/rooms" className="nav-mobile-book">{t.nav_cta}</Link>
        </div>
      </div>
    </>
  );
}
