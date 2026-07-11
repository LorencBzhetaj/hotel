import { useState, useEffect, useMemo } from "react";
import bookingService from "../Services/bookingService";
import roomService from "../Services/roomService";

const EMPTY = { fullName: "", email: "", phoneNumber: "", message: "", checkInDate: "", checkOutDate: "" };

const SC = {
  Confirmed: { bg: "#f0fdf4", text: "#15803d", dot: "#22c55e", border: "#bbf7d0" },
  Pending:   { bg: "#fffbeb", text: "#b45309", dot: "#f59e0b", border: "#fde68a" },
  Cancelled: { bg: "#fef2f2", text: "#b91c1c", dot: "#ef4444", border: "#fecaca" },
};

const inp = { width: "100%", border: "1px solid #e5e7eb", background: "#fff", padding: "9px 13px", borderRadius: 10, fontSize: 13, color: "#111827", outline: "none", fontFamily: "inherit", boxSizing: "border-box", transition: "border-color .15s" };

function Label({ children }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 6 }}>{children}</div>;
}

export default function Bookings() {
  const [bookings,      setBookings]      = useState([]);
  const [rooms,         setRooms]         = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState("");
  const [success,       setSuccess]       = useState("");
  const [change,        setChange]        = useState(0);
  const [search,        setSearch]        = useState("");
  const [statusFilter,  setStatusFilter]  = useState("All");
  const [showAdd,       setShowAdd]       = useState(false);
  const [form,          setForm]          = useState(EMPTY);
  const [selectedRoom,  setSelectedRoom]  = useState("");
  const [addBusy,       setAddBusy]       = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const flash = (msg, isErr = false) => {
    if (isErr) setError(msg);
    else { setSuccess(msg); setTimeout(() => setSuccess(""), 3000); }
  };

  useEffect(() => {
    let alive = true;
    setLoading(true);
    Promise.all([bookingService.getBookings(), roomService.getRooms()])
      .then(([bd, rd]) => {
        if (!alive) return;
        if (bd.success) setBookings(bd.bookings);
        if (rd.success) setRooms(rd.rooms);
      })
      .catch(() => { if (alive) flash("Failed to load data.", true); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [change]);

  const counts = useMemo(() => ({
    All:       bookings.length,
    Confirmed: bookings.filter(b => b.status === "Confirmed").length,
    Pending:   bookings.filter(b => b.status === "Pending").length,
    Cancelled: bookings.filter(b => b.status === "Cancelled").length,
  }), [bookings]);

  const filtered = useMemo(() => {
    let list = bookings;
    if (statusFilter !== "All") list = list.filter(b => b.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(b =>
        b.fullName?.toLowerCase().includes(q) ||
        b.email?.toLowerCase().includes(q) ||
        b.phoneNumber?.toString().includes(q)
      );
    }
    return list;
  }, [bookings, statusFilter, search]);

  const roomName = b => rooms.find(r => r.id === Number(b.roomId))?.name ?? `Room #${b.roomId}`;
  const fmtDate  = d => d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";

  const onFormChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submitAdd = async () => {
    if (!form.fullName.trim())   return flash("Full name is required.", true);
    if (!form.phoneNumber.trim()) return flash("Phone number is required.", true);
    if (!selectedRoom)            return flash("Please select a room.", true);
    if (form.checkInDate && form.checkOutDate &&
        new Date(form.checkOutDate) <= new Date(form.checkInDate))
      return flash("Check-out must be after check-in.", true);
    setAddBusy(true);
    try {
      const res = await bookingService.addBooking({ ...form, roomId: Number(selectedRoom) });
      if (res?.success) {
        setShowAdd(false); setForm(EMPTY); setSelectedRoom(""); setChange(c => c + 1);
        flash("Booking added successfully.");
      } else flash(res?.message || "Failed to add booking.", true);
    } catch { flash("Failed to add booking.", true); }
    finally { setAddBusy(false); }
  };

  const confirm = async id => {
    try {
      const res = await bookingService.confirmBooking(id);
      if (res?.success) { setChange(c => c + 1); flash("Booking confirmed."); }
      else flash(res?.message || "Failed to confirm.", true);
    } catch { flash("Failed to confirm booking.", true); }
  };

  const remove = async id => {
    if (!window.confirm("Delete this booking? This cannot be undone.")) return;
    try {
      const res = await bookingService.deleteBooking(id);
      if (res?.success) { setChange(c => c + 1); flash("Booking deleted."); }
      else flash(res?.message || "Failed to delete.", true);
    } catch { flash("Failed to delete.", true); }
  };

  const skel = (w = "100%") => (
    <div style={{ height: 14, borderRadius: 5, background: "#f3f4f6", animation: "bkPulse 1.4s ease-in-out infinite", width: w }} />
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f8f8f6", padding: "36px 36px 64px", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @keyframes bkPulse { 0%,100%{opacity:1} 50%{opacity:.45} }
        .bk-row:hover td { background: #fafaf8 !important; }
        .bk-inp:focus { border-color: #f59e0b !important; }
        .bk-tab-btn { border: 1px solid #e5e7eb; background: #fff; border-radius: 9px; padding: 8px 16px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; gap: 7px; transition: all .15s; color: #6b7280; }
        .bk-tab-btn.active { background: #111827; border-color: #111827; color: #fff; }
        .bk-tab-btn:hover:not(.active) { border-color: #9ca3af; color: #374151; }
        .bk-action { border: none; border-radius: 7px; padding: 5px 12px; font-size: 11px; font-weight: 600; cursor: pointer; font-family: inherit; transition: all .15s; }
        .bk-action-confirm { background: #eff6ff; color: #2563eb; }
        .bk-action-confirm:hover { background: #2563eb; color: #fff; }
        .bk-action-delete { background: #fef2f2; color: #b91c1c; }
        .bk-action-delete:hover { background: #ef4444; color: #fff; }
        .bk-modal-backdrop { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,0.45); backdrop-filter: blur(4px); }
        .bk-modal { background: #fff; border-radius: 18px; box-shadow: 0 24px 64px rgba(0,0,0,0.18); width: 100%; max-width: 440px; max-height: 92vh; display: flex; flex-direction: column; }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 6 }}>Management</div>
        <h1 style={{ fontSize: 30, fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-.02em" }}>Bookings</h1>
        <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 4 }}>{bookings.length} total booking{bookings.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Alerts */}
      {error && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", padding: "12px 16px", borderRadius: 12, marginBottom: 20, fontSize: 13 }}>
          <span>{error}</span>
          <button onClick={() => setError("")} style={{ background: "none", border: "none", color: "#ef4444", fontWeight: 700, cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 0 }}>×</button>
        </div>
      )}
      {success && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", padding: "12px 16px", borderRadius: 12, marginBottom: 20, fontSize: 13, fontWeight: 500 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          {success}
        </div>
      )}

      {/* Status tabs + toolbar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["All", "Confirmed", "Pending", "Cancelled"].map(s => (
            <button key={s} className={`bk-tab-btn${statusFilter === s ? " active" : ""}`} onClick={() => setStatusFilter(s)}>
              {s}
              <span style={{ fontWeight: 700, fontSize: 12, opacity: .7 }}>{counts[s]}</span>
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <svg style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              className="bk-inp"
              placeholder="Search name, email or phone…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ ...inp, paddingLeft: 33, width: 240 }}
            />
          </div>
          <button onClick={() => { setForm(EMPTY); setSelectedRoom(""); setError(""); setShowAdd(true); }}
            style={{ display: "flex", alignItems: "center", gap: 7, background: "#111827", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
            Add Booking
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#fafafa", borderBottom: "1px solid #f3f4f6" }}>
                {["Guest", "Phone", "Room", "Check-in", "Check-out", "Status", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "12px 16px 12px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em", color: "#9ca3af", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [1,2,3,4,5].map(i => (
                  <tr key={i}>
                    {[1,2,3,4,5,6,7].map(j => (
                      <td key={j} style={{ padding: "16px" }}>{skel(j === 1 ? "80%" : "60%")}</td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ padding: "64px 16px", textAlign: "center", color: "#9ca3af", fontSize: 14 }}>
                  {search || statusFilter !== "All" ? "No bookings match your filters." : "No bookings yet."}
                </td></tr>
              ) : filtered.map(b => {
                const sc = SC[b.status] || SC.Pending;
                return (
                  <tr key={b.id} className="bk-row">
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ fontWeight: 600, color: "#111827" }}>{b.fullName}</div>
                      <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{b.email}</div>
                    </td>
                    <td style={{ padding: "14px 16px", color: "#6b7280", fontSize: 12 }}>{b.phoneNumber}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ background: "#fef3e2", border: "1px solid #fde68a", color: "#b45309", fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99 }}>
                        {roomName(b)}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px", color: "#6b7280", fontSize: 12, whiteSpace: "nowrap" }}>{fmtDate(b.checkInDate)}</td>
                    <td style={{ padding: "14px 16px", color: "#6b7280", fontSize: 12, whiteSpace: "nowrap" }}>{fmtDate(b.checkOutDate)}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 99, background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`, whiteSpace: "nowrap" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: sc.dot, flexShrink: 0 }} />
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        {b.status !== "Confirmed" && (
                          <button className="bk-action bk-action-confirm" onClick={() => confirm(b.id)}>Confirm</button>
                        )}
                        <button className="bk-action bk-action-delete" onClick={() => remove(b.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add booking modal */}
      {showAdd && (
        <div className="bk-modal-backdrop">
          <div className="bk-modal">
            <div style={{ padding: "22px 24px 18px", borderBottom: "1px solid #f3f4f6", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 4 }}>New Entry</div>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>Add Booking</h2>
              </div>
              <button onClick={() => setShowAdd(false)} style={{ width: 32, height: 32, borderRadius: 8, background: "#f3f4f6", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6b7280", flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div style={{ overflow: "auto", flex: 1, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div><Label>Full Name *</Label><input name="fullName" value={form.fullName} onChange={onFormChange} placeholder="John Smith" autoFocus className="bk-inp" style={inp} /></div>
              <div><Label>Email</Label><input name="email" type="email" value={form.email} onChange={onFormChange} placeholder="john@example.com" className="bk-inp" style={inp} /></div>
              <div><Label>Phone Number *</Label><input name="phoneNumber" type="tel" value={form.phoneNumber} onChange={onFormChange} placeholder="+355 69 123 4567" className="bk-inp" style={inp} /></div>
              <div>
                <Label>Room *</Label>
                <select value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)} className="bk-inp" style={inp}>
                  <option value="">— Select a room —</option>
                  {rooms.map(r => <option key={r.id} value={r.id}>{r.name} — €{Number(r.pricePerNight || 0).toLocaleString()}/night</option>)}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div><Label>Check-in</Label><input name="checkInDate" type="date" min={today} value={form.checkInDate} onChange={onFormChange} className="bk-inp" style={inp} /></div>
                <div><Label>Check-out</Label><input name="checkOutDate" type="date" min={form.checkInDate || today} value={form.checkOutDate} onChange={onFormChange} className="bk-inp" style={inp} /></div>
              </div>
              <div><Label>Notes</Label><textarea name="message" rows={3} value={form.message} onChange={onFormChange} placeholder="Any notes…" className="bk-inp" style={{ ...inp, resize: "none" }} /></div>
            </div>
            <div style={{ padding: "16px 24px", borderTop: "1px solid #f3f4f6", display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button onClick={() => setShowAdd(false)} style={{ padding: "9px 18px", borderRadius: 9, border: "1px solid #e5e7eb", background: "#fff", color: "#374151", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
              <button onClick={submitAdd} disabled={addBusy} style={{ padding: "9px 20px", borderRadius: 9, border: "none", background: addBusy ? "#d1d5db" : "#111827", color: "#fff", fontSize: 13, fontWeight: 600, cursor: addBusy ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
                {addBusy ? "Saving…" : "Save Booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
