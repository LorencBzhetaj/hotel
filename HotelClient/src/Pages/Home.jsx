import { Link, useNavigate } from "react-router-dom";
import { useLang } from "../Shared/useLang";
import { useState, useEffect, useRef } from "react";
import roomService from "../Admin/Services/roomService";

const ROOM_TYPES = ["Single", "Double", "Suite", "Deluxe", "Family", "Penthouse"];

const ROOM_IMAGES = {
  Single:    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
  Double:    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600",
  Suite:     "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600",
  Deluxe:    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600",
  Family:    "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600",
  Penthouse: "https://images.unsplash.com/photo-1630699144867-37acec97df5a?w=600",
};

const TICKER_ITEMS = [
  { value: "10,000+", label: "Happy Guests" },
  { value: "120",     label: "Rooms & Suites" },
  { value: "4.9 ★",   label: "Average Rating" },
  { value: "25",      label: "Years of Excellence" },
  { value: "47",      label: "Countries Welcomed" },
  { value: "24/7",    label: "Concierge Service" },
];

const TESTIMONIALS = [
  {
    quote: "We've stayed in luxury hotels across Europe and the Middle East — LuxStay stands apart. The attention to detail is extraordinary. Our suite was impeccable, the staff anticipated every need, and the breakfast spread was unlike anything we'd experienced.",
    author: "Alexandra M.",
    role: "Returning Guest · Vienna, Austria",
  },
];

const BENEFITS = [
  "Early access to exclusive room offers",
  "Seasonal packages before public release",
  "Monthly concierge tips & local guides",
];

export default function Home() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const tickerRef = useRef(null);

  useEffect(() => {
    roomService.getRooms().then((d) => {
      if (d.success) setRooms(d.rooms);
    }).catch(() => {});
  }, []);

  const countByType = (type) => rooms.filter((r) => r.roomType === type && r.isAvailable).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        .lx-root { font-family: 'Inter', sans-serif; color: #111827; background: #fff; }
        .lx-display { font-family: 'Playfair Display', serif; }

        /* ── Hero ── */
        .lx-hero { position: relative; height: 92vh; min-height: 560px; display: flex; align-items: center; overflow: hidden; }
        .lx-hero-bg { position: absolute; inset: 0; background-image: url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600'); background-size: cover; background-position: center; }
        .lx-hero-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.48); }
        .lx-hero-content { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; padding: 0 48px; width: 100%; }
        .lx-hero-tag { font-size: 11px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: #d97706; margin-bottom: 20px; }
        .lx-hero-title { font-size: clamp(42px, 6vw, 76px); font-weight: 700; color: #fff; line-height: 1.05; margin: 0 0 20px; }
        .lx-hero-title em { font-style: normal; color: #fbbf24; }
        .lx-hero-sub { font-size: 17px; font-weight: 300; color: rgba(255,255,255,0.75); max-width: 480px; line-height: 1.7; margin: 0 0 36px; }
        .lx-hero-actions { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
        .lx-btn-primary { background: #d97706; color: #fff; border: none; padding: 14px 32px; border-radius: 6px; font-size: 14px; font-weight: 500; cursor: pointer; transition: background .15s; text-decoration: none; display: inline-block; }
        .lx-btn-primary:hover { background: #b45309; }
        .lx-btn-ghost { background: transparent; color: #fff; border: 1px solid rgba(255,255,255,0.4); padding: 14px 28px; border-radius: 6px; font-size: 14px; font-weight: 400; cursor: pointer; transition: border-color .15s; text-decoration: none; display: inline-block; }
        .lx-btn-ghost:hover { border-color: rgba(255,255,255,0.8); }
        .lx-hero-scroll { position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 6px; color: rgba(255,255,255,0.5); font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; z-index: 2; }
        .lx-scroll-dot { width: 1px; height: 40px; background: rgba(255,255,255,0.3); animation: lxScrollAnim 1.6s ease-in-out infinite; }
        @keyframes lxScrollAnim { 0%,100%{transform:scaleY(0.3);opacity:.4} 50%{transform:scaleY(1);opacity:1} }

        /* ── Section shell ── */
        .lx-section { max-width: 1100px; margin: 0 auto; padding: 0 48px; }
        .lx-section-header { margin-bottom: 48px; }
        .lx-section-tag { font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: #9ca3af; margin-bottom: 10px; display: block; }
        .lx-section-title { font-size: clamp(28px, 4vw, 40px); font-weight: 600; color: #111827; margin: 0 0 10px; line-height: 1.2; }
        .lx-section-sub { font-size: 15px; color: #6b7280; font-weight: 300; max-width: 520px; line-height: 1.7; margin: 0; }

        /* ── Category grid ── */
        .lx-categories-wrap { padding: 96px 0; border-bottom: 1px solid #f3f4f6; }
        .lx-cat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .lx-cat-card { position: relative; border-radius: 10px; overflow: hidden; aspect-ratio: 4/3; cursor: pointer; }
        .lx-cat-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s ease; }
        .lx-cat-card:hover .lx-cat-img { transform: scale(1.05); }
        .lx-cat-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 60%); }
        .lx-cat-body { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 20px; }
        .lx-cat-count { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }
        .lx-cat-dot { width: 5px; height: 5px; border-radius: 50%; background: #d97706; display: inline-block; }
        .lx-cat-name { font-size: 20px; font-weight: 600; color: #fff; margin: 0 0 10px; font-family: 'Playfair Display', serif; }
        .lx-cat-cta { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.7); text-decoration: none; transition: color .15s; }
        .lx-cat-cta:hover { color: #fbbf24; }
        .lx-cat-cta-arrow { font-size: 14px; transition: transform .15s; }
        .lx-cat-card:hover .lx-cat-cta-arrow { transform: translateX(4px); }
        .lx-cat-footer { margin-top: 40px; display: flex; align-items: center; justify-content: space-between; }
        .lx-cat-footer-text { font-size: 14px; color: #9ca3af; }
        .lx-cat-footer-text strong { color: #111827; }
        .lx-btn-outline { border: 1px solid #e5e7eb; background: #fff; color: #374151; padding: 11px 24px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; transition: all .15s; text-decoration: none; display: inline-block; }
        .lx-btn-outline:hover { border-color: #d97706; color: #d97706; }

        /* ── Ticker ── */
        .lx-ticker-wrap { background: #111827; padding: 0; overflow: hidden; border-top: 1px solid #1f2937; border-bottom: 1px solid #1f2937; }
        .lx-ticker-track { display: flex; animation: lxTicker 28s linear infinite; width: max-content; }
        @keyframes lxTicker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .lx-ticker-track:hover { animation-play-state: paused; }
        .lx-ticker-item { display: flex; align-items: center; gap: 8px; padding: 20px 48px; border-right: 1px solid #374151; white-space: nowrap; }
        .lx-ticker-value { font-size: 18px; font-weight: 600; color: #fff; font-family: 'Playfair Display', serif; }
        .lx-ticker-label { font-size: 12px; color: #6b7280; font-weight: 400; letter-spacing: 0.05em; }
        .lx-ticker-sep { color: #d97706; font-size: 10px; margin: 0 16px; }

        /* ── Newsletter ── */
        .lx-nl-wrap { padding: 96px 0; border-bottom: 1px solid #f3f4f6; }
        .lx-nl-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        .lx-nl-benefits { display: flex; flex-direction: column; gap: 14px; margin-top: 28px; }
        .lx-nl-benefit { display: flex; align-items: center; gap: 12px; font-size: 14px; color: #4b5563; }
        .lx-nl-check { width: 18px; height: 18px; border-radius: 50%; background: #fef3c7; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .lx-nl-check::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #d97706; }
        .lx-nl-form { display: flex; flex-direction: column; gap: 12px; }
        .lx-nl-input { border: 1px solid #e5e7eb; border-radius: 6px; padding: 14px 18px; font-size: 14px; font-family: 'Inter', sans-serif; outline: none; transition: border-color .15s; background: #fff; color: #111827; }
        .lx-nl-input:focus { border-color: #d97706; }
        .lx-nl-submit { background: #111827; color: #fff; border: none; padding: 14px 28px; border-radius: 6px; font-size: 14px; font-weight: 500; cursor: pointer; transition: background .15s; font-family: 'Inter', sans-serif; }
        .lx-nl-submit:hover { background: #1f2937; }
        .lx-nl-fine { font-size: 12px; color: #9ca3af; margin-top: 4px; }
        .lx-nl-success { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 20px; text-align: center; }
        .lx-nl-success p { font-size: 14px; color: #065f46; margin: 0; }

        /* ── Testimonial ── */
        .lx-testi-wrap { padding: 96px 0; }
        .lx-testi-inner { max-width: 760px; margin: 0 auto; text-align: center; }
        .lx-testi-tag { font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: #9ca3af; display: block; margin-bottom: 36px; }
        .lx-testi-quote-mark { font-family: 'Playfair Display', serif; font-size: 72px; line-height: 0.5; color: #fbbf24; display: block; margin-bottom: 24px; }
        .lx-testi-text { font-family: 'Playfair Display', serif; font-size: clamp(18px, 2.5vw, 24px); font-weight: 400; color: #111827; line-height: 1.65; margin: 0 0 36px; font-style: italic; }
        .lx-testi-author { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .lx-testi-name { font-size: 14px; font-weight: 600; color: #111827; }
        .lx-testi-role { font-size: 12px; color: #9ca3af; }
        .lx-testi-verified { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; color: #6b7280; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 99px; padding: 4px 12px; margin-top: 20px; }
        .lx-testi-verified-dot { width: 6px; height: 6px; border-radius: 50%; background: #10b981; }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .lx-section { padding: 0 24px; }
          .lx-hero-content { padding: 0 24px; }
          .lx-cat-grid { grid-template-columns: repeat(2, 1fr); }
          .lx-nl-grid { grid-template-columns: 1fr; gap: 36px; }
          .lx-categories-wrap, .lx-nl-wrap, .lx-testi-wrap { padding: 64px 0; }
        }
        @media (max-width: 600px) {
          .lx-cat-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="lx-root lx-display-off">

        {/* ── Hero ── */}
        <section className="lx-hero">
          <div className="lx-hero-bg" />
          <div className="lx-hero-overlay" />
          <div className="lx-hero-content">
            <p className="lx-hero-tag">LuxStay Hotel &amp; Suites — Tirana</p>
            <h1 className="lx-hero-title lx-display">
              Where every stay<br />becomes a <em>story.</em>
            </h1>
            <p className="lx-hero-sub">
              World-class rooms, personal concierge, and a location at the heart of the city. Your perfect stay is one booking away.
            </p>
            <div className="lx-hero-actions">
              <Link to="/rooms" className="lx-btn-primary">Explore Rooms</Link>
              <Link to="/about" className="lx-btn-ghost">Our Story</Link>
            </div>
          </div>
          <div className="lx-hero-scroll">
            <span>Scroll</span>
            <div className="lx-scroll-dot" />
          </div>
        </section>

        {/* ── Room Categories ── */}
        <div className="lx-categories-wrap">
          <div className="lx-section">
            <div className="lx-section-header">
              <span className="lx-section-tag">The Collection</span>
              <h2 className="lx-section-title lx-display">Browse by room type</h2>
              <p className="lx-section-sub">
                From intimate singles to sweeping penthouses — each room type crafted for a different kind of stay.
              </p>
            </div>

            <div className="lx-cat-grid">
              {ROOM_TYPES.map((type) => {
                const count = countByType(type);
                return (
                  <div
                    key={type}
                    className="lx-cat-card"
                    onClick={() => navigate(`/rooms?type=${type}`)}
                  >
                    <img
                      className="lx-cat-img"
                      src={ROOM_IMAGES[type]}
                      alt={type}
                      loading="lazy"
                    />
                    <div className="lx-cat-overlay" />
                    <div className="lx-cat-body">
                      <span className="lx-cat-count">
                        <span className="lx-cat-dot" />
                        {count > 0 ? `${count} available` : "Available on request"}
                      </span>
                      <h3 className="lx-cat-name">{type}</h3>
                      <span className="lx-cat-cta">
                        View rooms <span className="lx-cat-cta-arrow">→</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lx-cat-footer">
              <p className="lx-cat-footer-text">
                <strong>{rooms.filter(r => r.isAvailable).length}</strong> rooms available right now · Free cancellation on most bookings
              </p>
              <Link to="/rooms" className="lx-btn-outline">View all rooms →</Link>
            </div>
          </div>
        </div>

        {/* ── Stats Ticker ── */}
        <div className="lx-ticker-wrap">
          <div className="lx-ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <div key={i} className="lx-ticker-item">
                <span className="lx-ticker-value">{item.value}</span>
                <span className="lx-ticker-label">{item.label}</span>
                <span className="lx-ticker-sep">◆</span>
              </div>
            ))}
          </div>
        </div>

        

        {/* ── Testimonial ── */}
        <div className="lx-testi-wrap" style={{ borderBottom: "1px solid #f3f4f6" }}>
          <div className="lx-section">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="lx-testi-inner">
                <span className="lx-testi-tag">Voices of our guests</span>
                <span className="lx-testi-quote-mark">"</span>
                <p className="lx-testi-text">{t.quote}</p>
                <div className="lx-testi-author">
                  <span className="lx-testi-name">{t.author}</span>
                  <span className="lx-testi-role">{t.role}</span>
                </div>
                <div>
                  <div className="lx-testi-verified">
                    <div className="lx-testi-verified-dot" />
                    Verified guest · reviewed after checkout
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
