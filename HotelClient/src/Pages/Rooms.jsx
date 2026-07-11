import { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import roomService from "../Admin/Services/roomService";
import bookingService from "../Admin/Services/bookingService";
import Lightbox from "../Shared/Lightbox";

const TYPES  = ["All", "Single", "Double", "Suite", "Deluxe", "Family", "Penthouse"];
const PRICES = [
  { label: "Any price",    min: 0,   max: Infinity },
  { label: "Under €100",   min: 0,   max: 99 },
  { label: "€100 – €200",  min: 100, max: 200 },
  { label: "€200 – €500",  min: 200, max: 500 },
  { label: "€500+",        min: 500, max: Infinity },
];
const SORTS = [
  { label: "Newest First",       fn: (a, b) => b.id - a.id },
  { label: "Price: Low to High", fn: (a, b) => a.pricePerNight - b.pricePerNight },
  { label: "Price: High to Low", fn: (a, b) => b.pricePerNight - a.pricePerNight },
  { label: "Name A–Z",           fn: (a, b) => a.name.localeCompare(b.name) },
];

// Returns true if a booking's confirmed dates overlap [checkIn, checkOut)
function isRoomBookedOnDates(bookings, roomId, checkIn, checkOut) {
  if (!checkIn || !checkOut) return false;
  const ci = new Date(checkIn);
  const co = new Date(checkOut);
  return bookings.some(b => {
    if (Number(b.roomId) !== Number(roomId)) return false;
    if (b.status === "Cancelled") return false;
    if (!b.checkInDate || !b.checkOutDate) return false;
    const bci = new Date(b.checkInDate);
    const bco = new Date(b.checkOutDate);
    // Overlap: b starts before our checkout AND b ends after our checkin
    return bci < co && bco > ci;
  });
}

export default function Rooms() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [rooms, setRooms]       = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [lightbox, setLightbox] = useState(null);

  const [typeIdx, setTypeIdx]   = useState(() => {
    const t = searchParams.get("type");
    return t ? Math.max(0, TYPES.indexOf(t)) : 0;
  });
  const [priceIdx, setPriceIdx] = useState(0);
  const [sortIdx, setSortIdx]   = useState(0);
  const [search, setSearch]     = useState("");

  // Date filter
  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn]   = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [dateFilterActive, setDateFilterActive] = useState(
    !!(searchParams.get("checkIn") && searchParams.get("checkOut"))
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const n = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
    return n > 0 ? n : 0;
  }, [checkIn, checkOut]);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      roomService.getRooms(),
      bookingService.getBookings(),
    ]).then(([rd, bd]) => {
      if (rd.success) setRooms(rd.rooms);
      if (bd.success) setBookings(bd.bookings);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const p = PRICES[priceIdx];
    return [...rooms]
      .filter(r => {
        const matchType   = typeIdx === 0 || r.roomType === TYPES[typeIdx];
        const matchPrice  = r.pricePerNight >= p.min && r.pricePerNight <= p.max;
        const matchSearch = !search ||
          r.name?.toLowerCase().includes(search.toLowerCase()) ||
          r.roomType?.toLowerCase().includes(search.toLowerCase());
        // Date availability filter
        const matchDates = !dateFilterActive || !checkIn || !checkOut
          ? true
          : !isRoomBookedOnDates(bookings, r.id, checkIn, checkOut);
        return matchType && matchPrice && matchSearch && matchDates;
      })
      .sort(SORTS[sortIdx].fn);
  }, [rooms, bookings, typeIdx, priceIdx, sortIdx, search, dateFilterActive, checkIn, checkOut]);

  const hasFilters = typeIdx !== 0 || priceIdx !== 0 || search || dateFilterActive;

  const clearAll = () => {
    setTypeIdx(0); setPriceIdx(0); setSearch("");
    setCheckIn(""); setCheckOut(""); setDateFilterActive(false);
  };

  const applyDates = () => {
    if (checkIn && checkOut && new Date(checkOut) > new Date(checkIn)) {
      setDateFilterActive(true);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        .rm-root { font-family: 'Inter', sans-serif; color: #111827; background: #fff; min-height: 100vh; }

        .rm-header { padding: 64px 48px 44px; border-bottom: 1px solid #f3f4f6; max-width: 1200px; margin: 0 auto; }
        .rm-tag    { font-size: 11px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: #9ca3af; margin-bottom: 10px; display: block; }
        .rm-title  { font-size: clamp(28px, 5vw, 48px); font-weight: 600; color: #111827; margin: 0 0 8px; font-family: 'Playfair Display', serif; }
        .rm-sub    { font-size: 14.5px; color: #6b7280; font-weight: 300; margin: 0; }
        .rm-sub strong { color: #111827; font-weight: 500; }

        /* Date filter bar */
        .rm-date-bar {
          max-width: 1200px; margin: 0 auto;
          padding: 20px 48px;
          background: #fafaf8;
          border-bottom: 1px solid #f3f4f6;
          display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px;
        }
        .rm-date-group { display: flex; flex-direction: column; gap: 5px; }
        .rm-date-label { font-size: 11px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: #9ca3af; }
        .rm-date-input {
          padding: 9px 14px; border: 1px solid #e5e7eb; border-radius: 8px;
          font-size: 13.5px; font-family: 'Inter', sans-serif; color: #111827;
          background: #fff; outline: none; cursor: pointer;
          transition: border-color .15s;
        }
        .rm-date-input:focus { border-color: #b45309; }
        .rm-date-apply {
          background: #111827; color: #fff; border: none;
          padding: 10px 22px; border-radius: 8px;
          font-size: 13px; font-weight: 500; cursor: pointer;
          font-family: 'Inter', sans-serif; transition: background .15s;
          margin-bottom: 0; align-self: flex-end;
        }
        .rm-date-apply:hover { background: #1f2937; }
        .rm-date-apply:disabled { opacity: .4; cursor: not-allowed; }
        .rm-date-active-tag {
          align-self: flex-end;
          display: flex; align-items: center; gap: 8px;
          background: #fef3e2; border: 1px solid #fde68a;
          color: #92400e; font-size: 12px; font-weight: 600;
          padding: 9px 14px; border-radius: 8px;
        }
        .rm-date-active-tag button {
          background: none; border: none; color: #b45309; font-size: 15px;
          cursor: pointer; padding: 0; line-height: 1;
        }
        .rm-nights-badge {
          align-self: flex-end;
          font-size: 12px; color: #6b7280;
          background: #f3f4f6; padding: 9px 14px; border-radius: 8px;
        }
        .rm-nights-badge strong { color: #111827; }

        /* Filter chips */
        .rm-filters-bar { max-width: 1200px; margin: 0 auto; padding: 18px 48px; border-bottom: 1px solid #f3f4f6; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
        .rm-filter-group { display: flex; gap: 5px; flex-wrap: wrap; }
        .rm-chip { padding: 6px 13px; border-radius: 99px; font-size: 12px; font-weight: 500; border: 1px solid #e5e7eb; background: #fff; color: #6b7280; cursor: pointer; transition: all .15s; white-space: nowrap; font-family: 'Inter', sans-serif; }
        .rm-chip:hover  { border-color: #b45309; color: #b45309; }
        .rm-chip.active { background: #111827; border-color: #111827; color: #fff; }
        .rm-sort-wrap { margin-left: auto; display: flex; align-items: center; gap: 8px; }
        .rm-sort  { font-size: 12px; border: 1px solid #e5e7eb; border-radius: 6px; padding: 7px 10px; color: #374151; background: #fff; cursor: pointer; outline: none; font-family: 'Inter', sans-serif; }
        .rm-sort:focus { border-color: #b45309; }
        .rm-search { font-size: 13px; border: 1px solid #e5e7eb; border-radius: 7px; padding: 7px 13px; outline: none; font-family: 'Inter', sans-serif; color: #111827; width: 200px; transition: border-color .15s; }
        .rm-search:focus { border-color: #111827; }
        .rm-clear { font-size: 12px; color: #b45309; cursor: pointer; background: none; border: none; font-family: 'Inter', sans-serif; padding: 0; }
        .rm-clear:hover { text-decoration: underline; }

        /* Grid */
        .rm-body { max-width: 1200px; margin: 0 auto; padding: 40px 48px 96px; }
        .rm-count { font-size: 13px; color: #9ca3af; margin-bottom: 28px; }
        .rm-count strong { color: #111827; }
        .rm-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }

        /* Card */
        .rm-card { position: relative; cursor: pointer; overflow: hidden; background: #f9fafb; }
        .rm-card-img-wrap { position: relative; aspect-ratio: 4/3; overflow: hidden; }
        .rm-card-img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; display: block; }
        .rm-card:hover .rm-card-img { transform: scale(1.05); }
        .rm-card-img-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0); transition: background .3s; }
        .rm-card:hover .rm-card-img-overlay { background: rgba(0,0,0,0.18); }
        .rm-card-cta { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity .25s; }
        .rm-card:hover .rm-card-cta { opacity: 1; }
        .rm-cta-btn { background: #fff; color: #111827; border: none; padding: 10px 22px; border-radius: 5px; font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'Inter', sans-serif; }
        .rm-unavail-badge { position: absolute; top: 12px; left: 12px; background: rgba(0,0,0,0.72); color: #fff; font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; }
        .rm-booked-badge  { position: absolute; top: 12px; left: 12px; background: rgba(180,83,9,0.9); color: #fff; font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; }
        .rm-type-badge  { position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.92); color: #374151; font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; }

        .rm-card-body { padding: 16px 16px 18px; background: #fff; border-bottom: 1px solid #f3f4f6; }
        .rm-card-type { font-size: 10px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #9ca3af; margin-bottom: 3px; }
        .rm-card-name { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 600; color: #111827; margin: 0 0 6px; }
        .rm-card-meta { font-size: 12px; color: #9ca3af; display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
        .rm-card-meta span { display: flex; align-items: center; gap: 4px; }
        .rm-card-footer { display: flex; align-items: center; justify-content: space-between; }
        .rm-card-price { font-size: 20px; font-weight: 600; color: #111827; font-family: 'Playfair Display', serif; }
        .rm-card-price-sub { font-size: 11px; color: #9ca3af; font-weight: 400; font-family: 'Inter', sans-serif; }
        .rm-card-price-total { font-size: 12px; color: #b45309; font-weight: 500; font-family: 'Inter', sans-serif; margin-top: 2px; }
        .rm-card-actions { display: flex; gap: 7px; }
        .rm-btn-detail { font-size: 12px; padding: 7px 13px; border: 1px solid #e5e7eb; border-radius: 5px; background: #fff; color: #374151; cursor: pointer; font-family: 'Inter', sans-serif; transition: all .15s; }
        .rm-btn-detail:hover { border-color: #111827; color: #111827; }
        .rm-btn-book { font-size: 12px; padding: 7px 15px; border: none; border-radius: 5px; background: #111827; color: #fff; cursor: pointer; font-family: 'Inter', sans-serif; transition: background .15s; }
        .rm-btn-book:hover { background: #1f2937; }
        .rm-btn-book:disabled { opacity: .35; cursor: not-allowed; }

        /* Skeletons */
        .rm-skeleton { background: #f3f4f6; }
        .rm-skel-img  { aspect-ratio: 4/3; background: #e5e7eb; animation: rmPulse 1.5s ease-in-out infinite; }
        .rm-skel-body { padding: 16px; display: flex; flex-direction: column; gap: 8px; }
        .rm-skel-line { height: 12px; border-radius: 4px; background: #e5e7eb; animation: rmPulse 1.5s ease-in-out infinite; }
        @keyframes rmPulse { 0%,100%{opacity:1} 50%{opacity:.5} }

        .rm-empty { grid-column: 1/-1; text-align: center; padding: 80px 20px; }
        .rm-empty-title { font-family: 'Playfair Display', serif; font-size: 24px; color: #111827; margin: 0 0 8px; }
        .rm-empty-sub { font-size: 14px; color: #9ca3af; }

        @media(max-width: 1024px) {
          .rm-header, .rm-date-bar, .rm-filters-bar, .rm-body { padding-left: 28px; padding-right: 28px; }
        }
        @media(max-width: 900px) {
          .rm-grid { grid-template-columns: repeat(2,1fr); }
          .rm-header, .rm-date-bar, .rm-filters-bar, .rm-body { padding-left: 20px; padding-right: 20px; }
          .rm-search { width: 150px; }
        }
        @media(max-width: 600px) {
          .rm-grid { grid-template-columns: 1fr; }
          .rm-sort-wrap { margin-left: 0; width: 100%; }
          .rm-date-bar { flex-direction: column; align-items: stretch; }
          .rm-date-apply { width: 100%; }
        }
      `}</style>

      {lightbox && <Lightbox imageUrl={lightbox.imageUrl} roomName={lightbox.name} onClose={() => setLightbox(null)} />}

      <div className="rm-root">

        <div className="rm-header">
          <span className="rm-tag">Our rooms</span>
          <h1 className="rm-title" style={{ fontFamily: "'Playfair Display', serif" }}>The Collection</h1>
          <p className="rm-sub">
            <strong>{rooms.filter(r => r.isAvailable).length} rooms</strong> available — from intimate singles to sweeping penthouses.
          </p>
        </div>

        {/* ── Date availability filter ── */}
        <div className="rm-date-bar">
          <div className="rm-date-group">
            <label className="rm-date-label">Check-in</label>
            <input
              type="date"
              className="rm-date-input"
              value={checkIn}
              min={today}
              max={checkOut || undefined}
              onChange={e => { setCheckIn(e.target.value); setDateFilterActive(false); }}
            />
          </div>
          <div className="rm-date-group">
            <label className="rm-date-label">Check-out</label>
            <input
              type="date"
              className="rm-date-input"
              value={checkOut}
              min={checkIn || today}
              onChange={e => { setCheckOut(e.target.value); setDateFilterActive(false); }}
            />
          </div>
          {nights > 0 && !dateFilterActive && (
            <span className="rm-nights-badge"><strong>{nights}</strong> night{nights !== 1 ? "s" : ""}</span>
          )}
          <button
            className="rm-date-apply"
            disabled={!checkIn || !checkOut || new Date(checkOut) <= new Date(checkIn)}
            onClick={applyDates}
          >
            Check Availability
          </button>
          {dateFilterActive && (
            <span className="rm-date-active-tag">
              ✓ Showing available rooms · {nights} night{nights !== 1 ? "s" : ""}
              <button onClick={() => { setCheckIn(""); setCheckOut(""); setDateFilterActive(false); }} title="Clear dates">×</button>
            </span>
          )}
        </div>

        {/* ── Type / Price / Sort filters ── */}
        <div className="rm-filters-bar">
          <div className="rm-filter-group">
            {TYPES.map((t, i) => (
              <button key={t} className={`rm-chip${typeIdx === i ? " active" : ""}`} onClick={() => setTypeIdx(i)}>{t}</button>
            ))}
          </div>
          <div className="rm-filter-group">
            {PRICES.map((p, i) => (
              <button key={p.label} className={`rm-chip${priceIdx === i ? " active" : ""}`} onClick={() => setPriceIdx(i)}>{p.label}</button>
            ))}
          </div>
          <div className="rm-sort-wrap">
            <input className="rm-search" placeholder="Search rooms..." value={search} onChange={e => setSearch(e.target.value)} />
            <select className="rm-sort" value={sortIdx} onChange={e => setSortIdx(Number(e.target.value))}>
              {SORTS.map((s, i) => <option key={s.label} value={i}>{s.label}</option>)}
            </select>
            {hasFilters && <button className="rm-clear" onClick={clearAll}>Clear all</button>}
          </div>
        </div>

        <div className="rm-body">
          <p className="rm-count">
            <strong>{filtered.length}</strong> room{filtered.length !== 1 ? "s" : ""} found
            {dateFilterActive && checkIn && checkOut && (
              <> · available {new Date(checkIn).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – {new Date(checkOut).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</>
            )}
          </p>
          <div className="rm-grid">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rm-skeleton">
                    <div className="rm-skel-img" />
                    <div className="rm-skel-body">
                      <div className="rm-skel-line" style={{ width: "40%" }} />
                      <div className="rm-skel-line" style={{ width: "70%" }} />
                      <div className="rm-skel-line" style={{ width: "55%" }} />
                    </div>
                  </div>
                ))
              : filtered.length === 0
              ? (
                <div className="rm-empty">
                  <p className="rm-empty-title">No rooms found</p>
                  <p className="rm-empty-sub">
                    {dateFilterActive
                      ? "All rooms are booked for your selected dates. Try different dates or "
                      : "Try adjusting your filters or "}
                    <button className="rm-clear" onClick={clearAll}>clear all filters</button>
                  </p>
                </div>
              )
              : filtered.map(room => {
                  const bookedOnDates = dateFilterActive && isRoomBookedOnDates(bookings, room.id, checkIn, checkOut);
                  const estimatedTotal = nights > 0 ? room.pricePerNight * nights : null;
                  return (
                    <div key={room.id} className="rm-card" onClick={() => navigate(`/rooms/${room.id}`)}>
                      <div className="rm-card-img-wrap">
                        <img className="rm-card-img" src={room.imageUrl} alt={room.name} loading="lazy" decoding="async" />
                        <div className="rm-card-img-overlay" />
                        <div className="rm-card-cta" onClick={e => { e.stopPropagation(); setLightbox(room); }}>
                          <button className="rm-cta-btn">View Room</button>
                        </div>
                        {bookedOnDates
                          ? <span className="rm-booked-badge">Booked</span>
                          : !room.isAvailable && <span className="rm-unavail-badge">Unavailable</span>
                        }
                        <span className="rm-type-badge">{room.roomType}</span>
                      </div>
                      <div className="rm-card-body" onClick={e => e.stopPropagation()}>
                        <p className="rm-card-type">{room.roomType}</p>
                        <h3 className="rm-card-name" style={{ fontFamily: "'Playfair Display', serif" }}>{room.name}</h3>
                        <div className="rm-card-meta">
                          <span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            Up to {room.maxGuests}
                          </span>
                          <span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                            {bookedOnDates ? "Booked for dates" : room.isAvailable ? "Available" : "Unavailable"}
                          </span>
                        </div>
                        <div className="rm-card-footer">
                          <div>
                            <span className="rm-card-price">€{room.pricePerNight}</span>
                            <span className="rm-card-price-sub"> / night</span>
                            {estimatedTotal && (
                              <div className="rm-card-price-total">≈ €{estimatedTotal.toLocaleString()} total</div>
                            )}
                          </div>
                          <div className="rm-card-actions">
                            <button className="rm-btn-detail" onClick={e => { e.stopPropagation(); navigate(`/rooms/${room.id}`); }}>Details</button>
                            <button
                              className="rm-btn-book"
                              disabled={!room.isAvailable || bookedOnDates}
                              onClick={e => {
                                e.stopPropagation();
                                const path = `/booking/${room.id}`;
                                const params = checkIn && checkOut
                                  ? `?checkIn=${checkIn}&checkOut=${checkOut}` : "";
                                navigate(path + params);
                              }}
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
            }
          </div>
        </div>
      </div>
    </>
  );
}
