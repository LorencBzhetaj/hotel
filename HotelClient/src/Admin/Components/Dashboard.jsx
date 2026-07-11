import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import bookingService from "../Services/bookingService";
import roomService from "../Services/roomService";

const MONTHS      = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const STATUS_COLORS = {
  Confirmed: { bg: "#f0fdf4", text: "#15803d", dot: "#22c55e", border: "#bbf7d0" },
  Pending:   { bg: "#fffbeb", text: "#b45309", dot: "#f59e0b", border: "#fde68a" },
  Cancelled: { bg: "#fef2f2", text: "#b91c1c", dot: "#ef4444", border: "#fecaca" },
};

function StatCard({ label, value, sub, accent = false, icon }) {
  return (
    <div style={{
      background: accent ? "#0f1117" : "#fff",
      border: `1px solid ${accent ? "rgba(255,255,255,0.08)" : "#e5e7eb"}`,
      borderRadius: 16, padding: "22px 24px",
      display: "flex", flexDirection: "column", gap: 12,
      transition: "box-shadow .15s",
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.07)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: accent ? "rgba(255,255,255,0.35)" : "#9ca3af" }}>{label}</span>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: accent ? "rgba(245,158,11,0.15)" : "#fef3e2", display: "flex", alignItems: "center", justifyContent: "center", color: "#f59e0b", flexShrink: 0 }}>{icon}</div>
      </div>
      <div>
        <div style={{ fontSize: 32, fontWeight: 800, color: accent ? "#fff" : "#111827", letterSpacing: "-.02em", lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 12, color: accent ? "rgba(255,255,255,0.3)" : "#9ca3af", marginTop: 5 }}>{sub}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [rooms,    setRooms]    = useState([]);
  const [loading,  setLoading]  = useState(true);

  const now = new Date();
  const [selMonth, setSelMonth] = useState(now.getMonth());
  const [selYear,  setSelYear]  = useState(now.getFullYear());

  useEffect(() => {
    Promise.all([bookingService.getBookings(), roomService.getRooms()])
      .then(([bd, rd]) => {
        if (bd.success) setBookings(bd.bookings);
        if (rd.success) setRooms(rd.rooms);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const confirmed = bookings.filter(b => b.status === "Confirmed").length;
  const pending   = bookings.filter(b => b.status === "Pending").length;
  const available = rooms.filter(r => r.isAvailable !== false).length;

  const years = useMemo(() => {
    const s = new Set([now.getFullYear()]);
    bookings.forEach(b => { const d = new Date(b.createdAt); if (!isNaN(d)) s.add(d.getFullYear()); });
    return [...s].sort((a, b) => b - a);
  }, [bookings]);

  const monthly = useMemo(() =>
    bookings.filter(b => {
      const d = new Date(b.createdAt);
      return !isNaN(d) && d.getMonth() === selMonth && d.getFullYear() === selYear;
    }), [bookings, selMonth, selYear]);

  const recent = useMemo(() => [...bookings].slice(0, 6), [bookings]);

  const roomName = b => rooms.find(r => r.id === Number(b.roomId))?.name ?? `Room #${b.roomId}`;
  const fmt = d => d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) : "—";

  // Mini bar chart data
  const barChart = useMemo(() => {
    const byDay = {};
    monthly.forEach(b => {
      const d = new Date(b.createdAt).getDate();
      byDay[d] = (byDay[d] || 0) + 1;
    });
    const max = Math.max(...Object.values(byDay), 1);
    return { byDay, max };
  }, [monthly]);

  const skel = (w = "100%", h = 16) => (
    <div style={{ height: h, borderRadius: 6, background: "#f3f4f6", animation: "adPulse 1.4s ease-in-out infinite", width: w }} />
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f8f8f6", padding: "36px 36px 64px", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @keyframes adPulse { 0%,100%{opacity:1} 50%{opacity:.45} }
        .dash-table tr:hover td { background: #fafaf8; }
        .dash-quick-link:hover { border-color: #f59e0b !important; box-shadow: 0 2px 12px rgba(0,0,0,0.05); }
        .dash-select { border: 1px solid #e5e7eb; border-radius: 8px; padding: 5px 10px; font-size: 12px; font-weight: 500; color: #374151; background: #fff; cursor: pointer; outline: none; font-family: inherit; }
        .dash-select:focus { border-color: #f59e0b; }
      `}</style>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 6 }}>Overview</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-.02em" }}>Dashboard</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "10px 14px" }}>
          <div style={{ width: 34, height: 34, background: "#111827", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "#f59e0b", fontSize: 13, fontWeight: 800, flexShrink: 0 }}>A</div>
          <div>
            <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 500 }}>Logged in as</div>
            <div style={{ fontSize: 13, color: "#111827", fontWeight: 700 }}>Admin</div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      {loading ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          {[1,2,3,4].map(i => <div key={i} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>{skel("60%", 12)}<div style={{marginTop:16}}>{skel("40%", 32)}</div>{skel("50%", 10)}</div>)}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          <StatCard label="Total Bookings" value={bookings.length} sub="All time" accent
            icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"/></svg>}
          />
          <StatCard label="Rooms Available" value={available} sub={`of ${rooms.length} total`}
            icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>}
          />
          <StatCard label="Confirmed" value={confirmed} sub="All time"
            icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>}
          />
          <StatCard label="Pending" value={pending} sub="Awaiting response"
            icon={<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>}
          />
        </div>
      )}

      {/* Middle row */}
      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 20, marginBottom: 20 }}>

        {/* Monthly breakdown */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", gap: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Monthly</span>
            <div style={{ display: "flex", gap: 6 }}>
              <select className="dash-select" value={selMonth} onChange={e => setSelMonth(Number(e.target.value))}>
                {MONTHS_FULL.map((m, i) => <option key={m} value={i}>{MONTHS[i]}</option>)}
              </select>
              <select className="dash-select" value={selYear} onChange={e => setSelYear(Number(e.target.value))}>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 20 }}>
            {[
              { label: "Total",     value: monthly.length,                                      color: "#111827" },
              { label: "Confirmed", value: monthly.filter(b => b.status === "Confirmed").length, color: "#15803d" },
              { label: "Pending",   value: monthly.filter(b => b.status === "Pending").length,   color: "#b45309" },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ background: "#f9fafb", border: "1px solid #f3f4f6", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: ".08em" }}>{label}</div>
                <div style={{ fontSize: 24, fontWeight: 800, color }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div>
            <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: ".08em" }}>Daily distribution</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 56 }}>
              {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                const cnt = barChart.byDay[day] || 0;
                const h = cnt ? Math.max(4, Math.round((cnt / barChart.max) * 48)) : 2;
                return (
                  <div key={day} title={`Day ${day}: ${cnt}`} style={{
                    flex: 1, height: h, borderRadius: 2,
                    background: cnt ? "#f59e0b" : "#f3f4f6",
                    transition: "background .15s",
                    cursor: cnt ? "default" : "default",
                  }} />
                );
              })}
            </div>
          </div>

          {monthly.length === 0 && (
            <div style={{ textAlign: "center", padding: "24px 0", color: "#9ca3af", fontSize: 13 }}>
              No bookings in {MONTHS_FULL[selMonth]} {selYear}
            </div>
          )}
        </div>

        {/* Recent bookings table */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: 24, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Recent Bookings</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fef3e2", border: "1px solid #fde68a", color: "#b45309", fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 99 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#f59e0b", animation: "adPulse 1.4s infinite" }} />
              Live
            </div>
          </div>

          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[1,2,3,4].map(i => <div key={i} style={{ display: "flex", gap: 16 }}>{skel("30%")}{skel("20%")}{skel("15%")}{skel("15%")}</div>)}
            </div>
          ) : recent.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 0", color: "#9ca3af", fontSize: 14 }}>No bookings yet.</div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="dash-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                    {["Guest", "Room", "Check-in", "Check-out", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", paddingBottom: 12, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em", color: "#9ca3af", paddingRight: 16 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recent.map(b => {
                    const sc = STATUS_COLORS[b.status] || STATUS_COLORS.Pending;
                    return (
                      <tr key={b.id}>
                        <td style={{ padding: "13px 16px 13px 0" }}>
                          <div style={{ fontWeight: 600, color: "#111827" }}>{b.fullName}</div>
                          <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{b.email}</div>
                        </td>
                        <td style={{ paddingRight: 16 }}>
                          <span style={{ background: "#fef3e2", border: "1px solid #fde68a", color: "#b45309", fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99 }}>
                            {roomName(b)}
                          </span>
                        </td>
                        <td style={{ color: "#6b7280", fontSize: 12, paddingRight: 16 }}>{fmt(b.checkInDate)}</td>
                        <td style={{ color: "#6b7280", fontSize: 12, paddingRight: 16 }}>{fmt(b.checkOutDate)}</td>
                        <td>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 99, background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                            <span style={{ width: 5, height: 5, borderRadius: "50%", background: sc.dot }} />
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {recent.length > 0 && (
            <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #f3f4f6" }}>
              <Link to="/admin/bookings" style={{ fontSize: 13, color: "#f59e0b", fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4 }}>
                View all bookings
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { to: "/admin/bookings", label: "Manage Bookings", sub: `${bookings.length} total · ${pending} pending`, iconBg: "#eff6ff", iconColor: "#2563eb",
            icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"/></svg> },
          { to: "/admin/dhomat",   label: "Manage Rooms",    sub: `${rooms.length} rooms · ${available} available`, iconBg: "#fef3e2", iconColor: "#b45309",
            icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
        ].map(({ to, label, sub, iconBg, iconColor, icon }) => (
          <Link key={to} to={to} className="dash-quick-link" style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, padding: "18px 20px", textDecoration: "none", transition: "border-color .15s, box-shadow .15s" }}>
            <div style={{ width: 42, height: 42, borderRadius: 11, background: iconBg, color: iconColor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{label}</div>
              <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{sub}</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
