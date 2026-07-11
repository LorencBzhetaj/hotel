import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { to: "/",        label: "Home" },
  { to: "/rooms",   label: "Rooms & Suites" },
  { to: "/about",   label: "About Us" },
  { to: "/contact", label: "Contact" },
];

const ROOM_TYPES = [
  { label: "Single Rooms",    to: "/rooms?type=Single" },
  { label: "Double Rooms",    to: "/rooms?type=Double" },
  { label: "Suites",          to: "/rooms?type=Suite" },
  { label: "Deluxe Rooms",    to: "/rooms?type=Deluxe" },
  { label: "Family Rooms",    to: "/rooms?type=Family" },
  { label: "Penthouse",       to: "/rooms?type=Penthouse" },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "#",
    icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Instagram",
    href: "#",
    icon: "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12c0 3.259.014 3.668.072 4.948.058 1.28.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.058 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.689.072-4.948 0-3.259-.014-3.667-.072-4.947-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#0f1117", color: "#e5e7eb" }}>
      <style>{`
        .ft-root { font-family: 'Inter', sans-serif; }
        .ft-top {
          max-width: 1200px; margin: 0 auto;
          padding: 72px 48px 56px;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 48px;
        }
        .ft-brand-desc {
          font-size: 13.5px; color: #6b7280; line-height: 1.75;
          max-width: 280px; font-weight: 300; margin: 0 0 24px;
        }
        .ft-socials { display: flex; gap: 10px; margin-top: 4px; }
        .ft-social-btn {
          width: 34px; height: 34px; border-radius: 8px;
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          transition: background .15s, border-color .15s; flex-shrink: 0;
        }
        .ft-social-btn:hover { background: #b45309; border-color: #b45309; }
        .ft-col-title {
          font-size: 11px; font-weight: 700; letter-spacing: .15em;
          text-transform: uppercase; color: #9ca3af;
          margin-bottom: 18px; display: block;
        }
        .ft-links { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
        .ft-links a {
          font-size: 13.5px; color: #6b7280; text-decoration: none;
          transition: color .15s; font-weight: 400;
        }
        .ft-links a:hover { color: #f59e0b; }
        .ft-contact-list { display: flex; flex-direction: column; gap: 14px; }
        .ft-contact-item { display: flex; gap: 10px; align-items: flex-start; }
        .ft-contact-icon { flex-shrink: 0; color: #b45309; margin-top: 1px; }
        .ft-contact-text { font-size: 13px; color: #6b7280; line-height: 1.5; }
        .ft-contact-text a { color: #6b7280; text-decoration: none; transition: color .15s; }
        .ft-contact-text a:hover { color: #f59e0b; }
        .ft-checktimes {
          display: flex; gap: 16px; margin-top: 20px;
        }
        .ft-checktime {
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px; padding: 12px 16px; flex: 1; text-align: center;
        }
        .ft-checktime-label { font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: #4b5563; margin-bottom: 4px; display: block; }
        .ft-checktime-time { font-size: 16px; font-weight: 700; color: #e5e7eb; }
        .ft-divider {
          max-width: 1200px; margin: 0 auto;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .ft-bottom {
          max-width: 1200px; margin: 0 auto;
          padding: 20px 48px;
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          flex-wrap: wrap;
        }
        .ft-copy { font-size: 12.5px; color: #4b5563; }
        .ft-bottom-links { display: flex; align-items: center; gap: 20px; }
        .ft-bottom-links a {
          font-size: 12px; color: #4b5563; text-decoration: none; transition: color .15s;
        }
        .ft-bottom-links a:hover { color: #9ca3af; }
        .ft-logo-text { font-size: 18px; font-weight: 800; color: #fff; letter-spacing: -.02em; margin-bottom: 14px; display: flex; align-items: center; gap: 9px; }
        .ft-logo-mark { width: 30px; height: 30px; background: #b45309; border-radius: 7px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ft-logo-amber { color: #f59e0b; }
        @media (max-width: 1024px) {
          .ft-top { grid-template-columns: 1fr 1fr; gap: 36px; padding: 56px 32px 48px; }
        }
        @media (max-width: 640px) {
          .ft-top { grid-template-columns: 1fr; padding: 48px 20px 36px; gap: 32px; }
          .ft-bottom { padding: 18px 20px; flex-direction: column; align-items: flex-start; gap: 10px; }
          .ft-brand-desc { max-width: 100%; }
        }
      `}</style>

      <div className="ft-root">
        <div className="ft-top">

          {/* Brand column */}
          <div>
            <div className="ft-logo-text">
              <div className="ft-logo-mark">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              Lux<span className="ft-logo-amber">Stay</span>
            </div>
            <p className="ft-brand-desc">
              A premier luxury hotel offering world-class comfort, exceptional dining, and unforgettable experiences in the heart of Tirana.
            </p>
            <div className="ft-socials">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} className="ft-social-btn" aria-label={s.label}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#9ca3af" }}>
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <span className="ft-col-title">Navigation</span>
            <ul className="ft-links">
              {QUICK_LINKS.map(l => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Room types */}
          <div>
            <span className="ft-col-title">Room Types</span>
            <ul className="ft-links">
              {ROOM_TYPES.map(l => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact + check times */}
          <div>
            <span className="ft-col-title">Contact</span>
            <div className="ft-contact-list">
              <div className="ft-contact-item">
                <svg className="ft-contact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="ft-contact-text">Rruga e Durrësit,<br />Tiranë, Albania</span>
              </div>
              <div className="ft-contact-item">
                <svg className="ft-contact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.4 2 2 0 0 1 3.62 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6 6l.82-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
                </svg>
                <span className="ft-contact-text"><a href="tel:+355697536334">+355 69 753 6334</a></span>
              </div>
              <div className="ft-contact-item">
                <svg className="ft-contact-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <span className="ft-contact-text"><a href="mailto:info@luxstay.al">info@luxstay.al</a></span>
              </div>
            </div>
            <div className="ft-checktimes">
              <div className="ft-checktime">
                <span className="ft-checktime-label">Check-in</span>
                <span className="ft-checktime-time">14:00</span>
              </div>
              <div className="ft-checktime">
                <span className="ft-checktime-label">Check-out</span>
                <span className="ft-checktime-time">12:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ft-divider" />

        <div className="ft-bottom">
          <span className="ft-copy">© {year} LuxStay Hotel. All rights reserved.</span>
          <div className="ft-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <Link to="/admin/login" style={{ color: "#374151" }}>Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
