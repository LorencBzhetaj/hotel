import { Link } from "react-router-dom";

const STATS = [
  { value: "10,000+", label: "Happy Guests", sub: "Welcomed from every continent" },
  { value: "25",      label: "Years of Service", sub: "A quarter-century of excellence" },
  { value: "120",     label: "Rooms & Suites", sub: "From singles to penthouses" },
  { value: "4.9 ★",   label: "Average Rating", sub: "Across all major platforms" },
];

const VALUES = [
  {
    title: "Genuine hospitality",
    body: "We believe a hotel stay should feel personal, not transactional. Every member of our team is trained to anticipate needs before they're expressed.",
  },
  {
    title: "Uncompromising quality",
    body: "From 600-thread-count linens to the produce sourced for our kitchen each morning — every detail is chosen with care and held to the same standard.",
  },
  {
    title: "A sense of place",
    body: "LuxStay is rooted in Tirana. We celebrate Albanian culture through our design, our menu, and our connections to the city's best experiences.",
  },
];

const TEAM = [
  { name: "Elira Hoxha",    role: "General Manager",     initials: "EH" },
  { name: "Ardian Kelmendi", role: "Head of Concierge",   initials: "AK" },
  { name: "Mirela Çela",    role: "Executive Chef",       initials: "MC" },
  { name: "Gentian Basha",   role: "Spa & Wellness Lead", initials: "GB" },
];

export default function About() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');
        .ab-root { font-family: 'Inter', sans-serif; color: #111827; background: #fff; }
        .ab-serif { font-family: 'Playfair Display', serif; }

        /* hero */
        .ab-hero { display: grid; grid-template-columns: 1fr 1fr; min-height: 520px; }
        .ab-hero-text { padding: 96px 64px 96px 48px; display: flex; flex-direction: column; justify-content: center; max-width: 560px; margin: 0 0 0 auto; }
        .ab-hero-tag  { font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: #9ca3af; margin-bottom: 16px; display: block; }
        .ab-hero-h1   { font-family: 'Playfair Display', serif; font-size: clamp(36px, 4.5vw, 60px); font-weight: 600; color: #111827; line-height: 1.1; margin: 0 0 20px; }
        .ab-hero-h1 em { font-style: italic; color: #d97706; }
        .ab-hero-p  { font-size: 16px; color: #6b7280; font-weight: 300; line-height: 1.8; margin: 0 0 32px; }
        .ab-hero-img { position: relative; overflow: hidden; }
        .ab-hero-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .ab-hero-year { position: absolute; bottom: 28px; left: 28px; background: rgba(255,255,255,0.95); padding: 14px 20px; }
        .ab-hero-year strong { display: block; font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: #111827; line-height: 1; }
        .ab-hero-year span { font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }

        /* section shell */
        .ab-section { max-width: 1100px; margin: 0 auto; padding: 0 48px; }
        .ab-divider  { height: 1px; background: #f3f4f6; }
        .ab-block    { padding: 96px 0; }

        /* stats */
        .ab-stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 0; }
        .ab-stat { padding: 40px 32px; border-right: 1px solid #f3f4f6; text-align: center; }
        .ab-stat:last-child { border-right: none; }
        .ab-stat-val { font-family: 'Playfair Display', serif; font-size: 42px; font-weight: 700; color: #111827; display: block; margin-bottom: 6px; }
        .ab-stat-label { font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 4px; }
        .ab-stat-sub { font-size: 12px; color: #9ca3af; font-weight: 300; }

        /* mission */
        .ab-mission-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        .ab-section-tag   { font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: #9ca3af; display: block; margin-bottom: 12px; }
        .ab-section-title { font-family: 'Playfair Display', serif; font-size: clamp(26px, 3.5vw, 42px); font-weight: 600; color: #111827; margin: 0 0 24px; line-height: 1.15; }
        .ab-section-title em { font-style: italic; }
        .ab-body-text { font-size: 15px; color: #6b7280; font-weight: 300; line-height: 1.85; margin: 0 0 16px; }
        .ab-cta-link { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; color: #111827; text-decoration: none; border-bottom: 1px solid #111827; padding-bottom: 2px; margin-top: 8px; transition: color .15s; }
        .ab-cta-link:hover { color: #d97706; border-color: #d97706; }

        /* values */
        .ab-values-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: #f3f4f6; border-top: 1px solid #f3f4f6; border-bottom: 1px solid #f3f4f6; }
        .ab-value { background: #fff; padding: 40px 32px; }
        .ab-value-num   { font-family: 'Playfair Display', serif; font-size: 48px; font-weight: 700; color: #f3f4f6; display: block; margin-bottom: 16px; line-height: 1; }
        .ab-value-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px; }
        .ab-value-body  { font-size: 14px; color: #6b7280; font-weight: 300; line-height: 1.8; margin: 0; }

        /* team */
        .ab-team-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 24px; margin-top: 48px; }
        .ab-team-card { text-align: center; }
        .ab-team-avatar { width: 72px; height: 72px; border-radius: 50%; background: #f9fafb; border: 1px solid #e5e7eb; display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 600; color: #374151; }
        .ab-team-name { font-size: 15px; font-weight: 500; color: #111827; margin-bottom: 3px; }
        .ab-team-role { font-size: 12px; color: #9ca3af; }

        /* location */
        .ab-location-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
        .ab-location-img  { position: relative; border-radius: 2px; overflow: hidden; }
        .ab-location-img img { width: 100%; height: 360px; object-fit: cover; display: block; }
        .ab-info-cards { display: flex; flex-direction: column; gap: 1px; background: #f3f4f6; }
        .ab-info-card  { background: #fff; padding: 20px 24px; display: flex; gap: 16px; align-items: flex-start; }
        .ab-info-icon  { width: 36px; height: 36px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
        .ab-info-label { font-size: 10px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #9ca3af; margin-bottom: 4px; }
        .ab-info-val   { font-size: 14px; font-weight: 500; color: #111827; }
        .ab-info-sub   { font-size: 12px; color: #9ca3af; margin-top: 2px; }

        @media(max-width:1024px){ .ab-hero{grid-template-columns:1fr} .ab-hero-img{display:none} .ab-stats-grid{grid-template-columns:repeat(2,1fr)} .ab-mission-grid,.ab-location-grid{grid-template-columns:1fr;gap:40px} .ab-team-grid{grid-template-columns:repeat(2,1fr)} }
        @media(max-width:768px){ .ab-section{padding:0 24px} .ab-hero-text{padding:64px 24px} .ab-values-grid{grid-template-columns:1fr} .ab-block{padding:64px 0} .ab-stat{padding:28px 20px} }
      `}</style>

      <div className="ab-root">

        {/* ── Hero ── */}
        <div className="ab-hero">
          <div className="ab-hero-text">
            <span className="ab-hero-tag">Our story</span>
            <h1 className="ab-hero-h1">
              A quarter-century of <em>exceptional</em> stays.
            </h1>
            <p className="ab-hero-p">
              LuxStay was founded in 1999 with a simple conviction: that a hotel should feel like the best version of home. Twenty-five years later, that belief shapes every thread, every dish, and every interaction within these walls.
            </p>
            <Link to="/rooms" className="ab-cta-link">
              Explore our rooms →
            </Link>
          </div>
          <div className="ab-hero-img">
            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200" alt="LuxStay Hotel exterior" />
            <div className="ab-hero-year">
              <strong>1999</strong>
              <span>Est. in Tirana</span>
            </div>
          </div>
        </div>

        <div className="ab-divider" />

        {/* ── Stats ── */}
        <div>
          <div className="ab-stats-grid">
            {STATS.map(s => (
              <div key={s.label} className="ab-stat">
                <span className="ab-stat-val">{s.value}</span>
                <p className="ab-stat-label">{s.label}</p>
                <p className="ab-stat-sub">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ab-divider" />

        {/* ── Mission ── */}
        <div className="ab-block">
          <div className="ab-section">
            <div className="ab-mission-grid">
              <div>
                <span className="ab-section-tag">Our mission</span>
                <h2 className="ab-section-title">
                  We make every stay feel <em>intentional.</em>
                </h2>
                <p className="ab-body-text">
                  We believe buying a hotel room should be exciting, not stressful. That's why we've built an inventory of inspected, quality-assured rooms available at prices that are fair and transparent.
                </p>
                <p className="ab-body-text">
                  Whether you're here for one night or one month, our team is dedicated to making sure your experience is nothing short of extraordinary — from the moment you step through the door to long after you've checked out.
                </p>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800"
                  alt="Hotel lobby"
                  style={{ width: "100%", height: 340, objectFit: "cover", display: "block", borderRadius: 2 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Values ── */}
        <div className="ab-values-grid">
          {VALUES.map((v, i) => (
            <div key={v.title} className="ab-value">
              <span className="ab-value-num">0{i + 1}</span>
              <h3 className="ab-value-title">{v.title}</h3>
              <p className="ab-value-body">{v.body}</p>
            </div>
          ))}
        </div>

        {/* ── Team ── */}
        <div className="ab-block">
          <div className="ab-section">
            <div style={{ maxWidth: 480, marginBottom: 0 }}>
              <span className="ab-section-tag">The people</span>
              <h2 className="ab-section-title">Behind every perfect stay</h2>
            </div>
            <div className="ab-team-grid">
              {TEAM.map(m => (
                <div key={m.name} className="ab-team-card">
                  <div className="ab-team-avatar">{m.initials}</div>
                  <p className="ab-team-name">{m.name}</p>
                  <p className="ab-team-role">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ab-divider" />

        {/* ── Location ── */}
        <div className="ab-block">
          <div className="ab-section">
            <div className="ab-location-grid">
              <div>
                <div className="ab-location-img">
                  <img src="https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800" alt="Hotel location" />
                </div>
              </div>
              <div>
                <span className="ab-section-tag">Find us</span>
                <h2 className="ab-section-title">In the heart of Tirana</h2>
                <p className="ab-body-text" style={{ marginBottom: 28 }}>
                  Steps from the city's most celebrated restaurants, cultural landmarks, and transport links — LuxStay sits where everything begins.
                </p>
                <div className="ab-info-cards">
                  {[
                    {
                      icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                      label: "Address", val: "Rruga e Durrësit 45", sub: "Tiranë 1001, Albania",
                    },
                    {
                      icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
                      label: "Check-in / Check-out", val: "From 14:00", sub: "Check-out by 12:00",
                    },
                    {
                      icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.4 2 2 0 0 1 3.62 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6 6l.82-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>,
                      label: "Phone", val: "+355 69 753 6334", sub: "Available 24/7",
                    },
                    {
                      icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                      label: "Email", val: "info@luxstay.al", sub: "We reply within 2 hours",
                    },
                  ].map(c => (
                    <div key={c.label} className="ab-info-card">
                      <div className="ab-info-icon">{c.icon}</div>
                      <div>
                        <p className="ab-info-label">{c.label}</p>
                        <p className="ab-info-val">{c.val}</p>
                        {c.sub && <p className="ab-info-sub">{c.sub}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
