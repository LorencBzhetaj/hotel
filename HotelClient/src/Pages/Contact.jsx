import { useState } from "react";

const INFO = [
  {
    label: "Address",
    val: "Rruga e Durrësit 45, Tiranë 1001",
    sub: "Albania",
    icon: <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>,
    icon2: <circle cx="12" cy="10" r="3"/>,
  },
  {
    label: "Phone",
    val: "+355 69 753 6334",
    sub: "Available 24/7",
    icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.4 2 2 0 0 1 3.62 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6 6l.82-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>,
  },
  {
    label: "Email",
    val: "info@luxstay.al",
    sub: "Reservations: reservations@luxstay.al",
    icon: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>,
    icon2: <polyline points="22,6 12,13 2,6"/>,
  },
  {
    label: "Reception",
    val: "Open 24 hours",
    sub: "Check-in 14:00 · Check-out 12:00",
    icon: <circle cx="12" cy="12" r="10"/>,
    icon2: <path d="M12 6v6l4 2"/>,
  },
];

export default function Contact() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');

        .ct-root {
          font-family: 'Inter', sans-serif;
          color: #111827;
          background: #fff;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        /* ── Left panel ── */
        .ct-left {
          background: #fff;
          display: flex;
          flex-direction: column;
          padding: 72px 56px 64px 56px;
          position: relative;
          z-index: 1;
        }

        .ct-tag {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d97706;
          display: block;
          margin-bottom: 16px;
        }

        .ct-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 3.5vw, 52px);
          font-weight: 600;
          color: #111827;
          line-height: 1.1;
          margin: 0 0 20px;
        }

        .ct-h1 em { font-style: italic; color: #d97706; }

        .ct-sub {
          font-size: 14px;
          color: #6b7280;
          font-weight: 300;
          line-height: 1.85;
          margin: 0 0 48px;
          max-width: 400px;
        }

        /* Info cards */
        .ct-info-stack {
          display: flex;
          flex-direction: column;
          gap: 1px;
          background: #f3f4f6;
          flex: 1;
        }

        .ct-info-card {
          background: #fff;
          padding: 22px 20px;
          display: flex;
          gap: 16px;
          align-items: flex-start;
          transition: background .18s, border-left .18s;
          border-left: 2px solid transparent;
        }

        .ct-info-card:hover {
          background: #fffbeb;
          border-left-color: #d97706;
        }

        .ct-info-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fef3c7;
          border-radius: 7px;
        }

        .ct-info-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: #9ca3af;
          margin-bottom: 4px;
        }

        .ct-info-val {
          font-size: 14px;
          font-weight: 500;
          color: #111827;
        }

        .ct-info-sub {
          font-size: 12px;
          color: #9ca3af;
          margin-top: 2px;
        }

        .ct-note {
          margin-top: 20px;
          border-left: 2px solid #d97706;
          padding: 13px 18px;
          background: #fffbeb;
          border-radius: 0 5px 5px 0;
        }

        .ct-note p {
          font-size: 12.5px;
          color: #78350f;
          line-height: 1.7;
          font-weight: 300;
        }

        .ct-note strong { font-weight: 500; }

        /* ── Right panel — image ── */
        .ct-right {
          position: relative;
          overflow: hidden;
          min-height: 100vh;
        }

        .ct-right img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ct-right::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0.08) 100%);
        }

        @media(max-width: 900px) {
          .ct-root { grid-template-columns: 1fr; }
          .ct-right { display: none; }
        }
      `}</style>

      <div className="ct-root">

        {/* ── Left: content ── */}
        <div className="ct-left">
          <span className="ct-tag">Get in touch</span>
          <h1 className="ct-h1">We'd love to <em>hear</em> from you.</h1>
          <p className="ct-sub">
            Whether you're planning a stay, organising a private event, or have a special request — our team responds within two hours, every day of the year.
          </p>

          <div className="ct-info-stack">
            {INFO.map(c => (
              <div key={c.label} className="ct-info-card">
                <div className="ct-info-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.8">
                    {c.icon}{c.icon2 || null}
                  </svg>
                </div>
                <div>
                  <p className="ct-info-label">{c.label}</p>
                  <p className="ct-info-val">{c.val}</p>
                  {c.sub && <p className="ct-info-sub">{c.sub}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="ct-note">
            <p><strong>Booking by phone?</strong> Call us directly on +355 69 753 6334 and quote "Direct" for priority handling and our best available rate guarantee.</p>
          </div>
        </div>

        {/* ── Right: full-height image ── */}
        <div className="ct-right">
          <img
            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600"
            alt="Hotel front desk"
          />
        </div>

      </div>
    </>
  );
}