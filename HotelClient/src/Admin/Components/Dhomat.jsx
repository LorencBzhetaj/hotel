import { useEffect, useState, useMemo } from "react";
import roomService from "../Services/roomService";
import roomImageService from "../Services/roomImageService";
import ImageUploader from "../../Shared/ImageUploader";

const EMPTY_FORM = { name: "", description: "", roomType: "", maxGuests: "", pricePerNight: "", imageUrl: "", isAvailable: true };
const ROOM_TYPES = ["Single", "Double", "Suite", "Deluxe", "Presidential", "Family"];

const inp = { width: "100%", border: "1px solid #e5e7eb", background: "#fff", padding: "9px 13px", borderRadius: 10, fontSize: 13, color: "#111827", outline: "none", fontFamily: "inherit", boxSizing: "border-box", transition: "border-color .15s" };

function Label({ children }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 6 }}>{children}</div>;
}

function Modal({ title, subtitle, onClose, children, footer }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
      <div style={{ background: "#fff", borderRadius: 18, boxShadow: "0 24px 64px rgba(0,0,0,0.18)", width: "100%", maxWidth: 440, maxHeight: "92vh", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "22px 24px 18px", borderBottom: "1px solid #f3f4f6", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 4 }}>{subtitle}</div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>{title}</h2>
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: "#f3f4f6", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6b7280", flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={{ overflow: "auto", flex: 1, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
        {footer && (
          <div style={{ padding: "16px 24px", borderTop: "1px solid #f3f4f6", display: "flex", justifyContent: "flex-end", gap: 8 }}>{footer}</div>
        )}
      </div>
    </div>
  );
}

function CancelBtn({ onClick }) {
  return <button onClick={onClick} style={{ padding: "9px 18px", borderRadius: 9, border: "1px solid #e5e7eb", background: "#fff", color: "#374151", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>;
}
function PrimaryBtn({ onClick, disabled, children }) {
  return <button onClick={onClick} disabled={disabled} style={{ padding: "9px 20px", borderRadius: 9, border: "none", background: disabled ? "#d1d5db" : "#111827", color: "#fff", fontSize: 13, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "inherit" }}>{children}</button>;
}

export default function Dhomat() {
  const [rooms,     setRooms]     = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState("");
  const [change,    setChange]    = useState(0);
  const [search,    setSearch]    = useState("");
  const [showAdd,   setShowAdd]   = useState(false);
  const [addForm,   setAddForm]   = useState(EMPTY_FORM);
  const [addBusy,   setAddBusy]   = useState(false);
  const [showEdit,  setShowEdit]  = useState(false);
  const [editForm,  setEditForm]  = useState({});
  const [editBusy,  setEditBusy]  = useState(false);
  const [imgRoom,   setImgRoom]   = useState(null);
  const [roomImages,setRoomImages]= useState([]);
  const [imgLoading,setImgLoading]= useState(false);
  const [imgUrl,    setImgUrl]    = useState("");
  const [imgBusy,   setImgBusy]   = useState(false);

  const flash = (msg, isErr = false) => {
    if (isErr) setError(msg);
    else { setSuccess(msg); setTimeout(() => setSuccess(""), 3000); }
  };

  useEffect(() => {
    let alive = true;
    setLoading(true);
    roomService.getRooms()
      .then(d => { if (alive && d.success) setRooms(d.rooms); })
      .catch(() => { if (alive) flash("Failed to load rooms.", true); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [change]);

  const filtered = useMemo(() => {
    if (!search.trim()) return rooms;
    const q = search.toLowerCase();
    return rooms.filter(r => r.name?.toLowerCase().includes(q) || r.roomType?.toLowerCase().includes(q));
  }, [rooms, search]);

  const onAddChange  = e => { const { name, value, type, checked } = e.target; setAddForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value })); };
  const onEditChange = e => { const { name, value, type, checked } = e.target; setEditForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value })); };

  const submitAdd = async () => {
    if (!addForm.name.trim()) return flash("Room name is required.", true);
    if (!addForm.roomType)    return flash("Room type is required.", true);
    if (!addForm.pricePerNight || Number(addForm.pricePerNight) <= 0) return flash("A valid price is required.", true);
    setAddBusy(true);
    try {
      const res = await roomService.addRoom({ ...addForm, pricePerNight: Number(addForm.pricePerNight), maxGuests: Number(addForm.maxGuests) || 1 });
      if (res?.success) { setShowAdd(false); setAddForm(EMPTY_FORM); setChange(c => c + 1); flash("Room created successfully."); }
      else flash(res?.message || "Failed to create room.", true);
    } catch { flash("Failed to create room.", true); }
    finally { setAddBusy(false); }
  };

  const openEdit = room => {
    setEditForm({ id: room.id, name: room.name || "", description: room.description || "", roomType: room.roomType || "", maxGuests: String(room.maxGuests || ""), pricePerNight: String(room.pricePerNight || ""), imageUrl: room.imageUrl || "", isAvailable: room.isAvailable ?? true });
    setError(""); setShowEdit(true);
  };

  const submitEdit = async () => {
    if (!editForm.name.trim()) return flash("Room name is required.", true);
    if (!editForm.roomType)    return flash("Room type is required.", true);
    setEditBusy(true);
    try {
      const res = await roomService.updateRoom({ ...editForm, pricePerNight: Number(editForm.pricePerNight), maxGuests: Number(editForm.maxGuests) || 1 });
      if (res?.success) { setShowEdit(false); setChange(c => c + 1); flash("Room updated successfully."); }
      else flash(res?.message || "Failed to update room.", true);
    } catch { flash("Failed to update room.", true); }
    finally { setEditBusy(false); }
  };

  const deleteRoom = async id => {
    if (!window.confirm("Delete this room? This cannot be undone.")) return;
    try {
      const res = await roomService.deleteRoom(id);
      if (res?.success) { setChange(c => c + 1); flash("Room deleted."); }
      else flash(res?.message || "Failed to delete.", true);
    } catch { flash("Failed to delete room.", true); }
  };

  const openImages = async room => {
    setImgRoom(room); setImgUrl(""); setImgLoading(true);
    try { const d = await roomImageService.getImages(room.id); if (d.success) setRoomImages(d.images || []); }
    catch { flash("Failed to load images.", true); }
    finally { setImgLoading(false); }
  };

  const addImage = async () => {
    if (!imgUrl) return;
    setImgBusy(true);
    try {
      const res = await roomImageService.addImage(imgRoom.id, imgUrl);
      if (res?.success) { setImgUrl(""); const d = await roomImageService.getImages(imgRoom.id); if (d.success) setRoomImages(d.images || []); flash("Image added."); }
      else flash(res?.message || "Failed to add image.", true);
    } catch { flash("Failed to add image.", true); }
    finally { setImgBusy(false); }
  };

  const deleteImage = async imageId => {
    try {
      const res = await roomImageService.deleteImage(imageId);
      if (res?.success) setRoomImages(p => p.filter(i => i.id !== imageId));
    } catch { flash("Failed to delete image.", true); }
  };

  const skel = (w = "100%") => (
    <div style={{ height: 14, borderRadius: 5, background: "#f3f4f6", animation: "dhPulse 1.4s ease-in-out infinite", width: w }} />
  );

  const available = rooms.filter(r => r.isAvailable !== false).length;

  const roomFormFields = (form, onChange, setForm) => (
    <>
      <div><Label>Room Name *</Label><input name="name" value={form.name} onChange={onChange} placeholder="e.g. Deluxe Ocean Suite" autoFocus className="dh-inp" style={inp} /></div>
      <div>
        <Label>Room Type *</Label>
        <select name="roomType" value={form.roomType} onChange={onChange} className="dh-inp" style={inp}>
          <option value="">— Select type —</option>
          {ROOM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div><Label>Max Guests</Label><input name="maxGuests" type="number" min="1" max="20" value={form.maxGuests} onChange={onChange} placeholder="2" className="dh-inp" style={inp} /></div>
        <div><Label>Price / Night (€) *</Label><input name="pricePerNight" type="number" min="1" step="1" value={form.pricePerNight} onChange={onChange} placeholder="150" className="dh-inp" style={inp} /></div>
      </div>
      <div><Label>Description</Label><textarea name="description" rows={3} value={form.description} onChange={onChange} placeholder="Briefly describe this room…" className="dh-inp" style={{ ...inp, resize: "none" }} /></div>
      <div>
        <Label>Cover Image</Label>
        <ImageUploader onImageReady={url => setForm(p => ({ ...p, imageUrl: url }))} />
      </div>
    </>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f8f8f6", padding: "36px 36px 64px", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @keyframes dhPulse { 0%,100%{opacity:1} 50%{opacity:.45} }
        .dh-row:hover td { background: #fafaf8 !important; }
        .dh-inp:focus { border-color: #f59e0b !important; }
        .dh-action { border: none; border-radius: 7px; padding: 5px 11px; font-size: 11px; font-weight: 600; cursor: pointer; font-family: inherit; transition: all .15s; }
        .dh-action-edit   { background: #eff6ff; color: #2563eb; }
        .dh-action-edit:hover   { background: #2563eb; color: #fff; }
        .dh-action-img    { background: #fef3e2; color: #b45309; }
        .dh-action-img:hover    { background: #f59e0b; color: #fff; }
        .dh-action-delete { background: #fef2f2; color: #b91c1c; }
        .dh-action-delete:hover { background: #ef4444; color: #fff; }
      `}</style>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 6 }}>Room Management</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-.02em" }}>Rooms Inventory</h1>
          <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 4 }}>{rooms.length} total · {available} available</p>
        </div>

        {/* Summary pills */}
        {!loading && (
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", fontSize: 12, fontWeight: 600, padding: "6px 13px", borderRadius: 99, display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
              {available} available
            </div>
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", fontSize: 12, fontWeight: 600, padding: "6px 13px", borderRadius: 99, display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444" }} />
              {rooms.length - available} unavailable
            </div>
          </div>
        )}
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

      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <div style={{ position: "relative" }}>
          <svg style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input className="dh-inp" placeholder="Search rooms…" value={search} onChange={e => setSearch(e.target.value)} style={{ ...inp, paddingLeft: 33, width: 240 }} />
        </div>
        <button onClick={() => { setAddForm(EMPTY_FORM); setError(""); setShowAdd(true); }}
          style={{ display: "flex", alignItems: "center", gap: 7, background: "#111827", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Add Room
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#fafafa", borderBottom: "1px solid #f3f4f6" }}>
                {["Image", "Name", "Type", "Guests", "Price / Night", "Status", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "12px 16px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em", color: "#9ca3af", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [1,2,3,4].map(i => (
                  <tr key={i}>
                    <td style={{ padding: 16 }}><div style={{ width: 72, height: 44, borderRadius: 8, background: "#f3f4f6", animation: "dhPulse 1.4s infinite" }} /></td>
                    {[1,2,3,4,5,6].map(j => <td key={j} style={{ padding: 16 }}>{skel(j === 0 ? "70%" : "55%")}</td>)}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ padding: "64px 16px", textAlign: "center", color: "#9ca3af", fontSize: 14 }}>
                  {search ? "No rooms match." : "No rooms yet."}
                </td></tr>
              ) : filtered.map(room => (
                <tr key={room.id} className="dh-row">
                  <td style={{ padding: "14px 16px" }}>
                    <img src={room.imageUrl || "https://placehold.co/72x44/f3f4f6/9ca3af?text=Room"} alt={room.name} loading="lazy" decoding="async"
                      style={{ width: 72, height: 44, objectFit: "cover", borderRadius: 8, border: "1px solid #f3f4f6", display: "block" }}
                      onError={e => { e.target.src = "https://placehold.co/72x44/f3f4f6/9ca3af?text=Room"; }} />
                  </td>
                  <td style={{ padding: "14px 16px", fontWeight: 600, color: "#111827" }}>{room.name}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ background: "#fef3e2", border: "1px solid #fde68a", color: "#b45309", fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99 }}>{room.roomType || "—"}</span>
                  </td>
                  <td style={{ padding: "14px 16px", color: "#6b7280", fontSize: 12 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                      {room.maxGuests || "—"}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", fontWeight: 600, color: "#f59e0b" }}>€{Number(room.pricePerNight || 0).toLocaleString()}</td>
                  <td style={{ padding: "14px 16px" }}>
                    {room.isAvailable !== false ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 99, background: "#f0fdf4", color: "#15803d", border: "1px solid #bbf7d0" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#22c55e" }} />Available
                      </span>
                    ) : (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 99, background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ef4444" }} />Unavailable
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", gap: 5 }}>
                      <button className="dh-action dh-action-edit"   onClick={() => openEdit(room)}>Edit</button>
                      <button className="dh-action dh-action-img"    onClick={() => openImages(room)}>Images</button>
                      <button className="dh-action dh-action-delete" onClick={() => deleteRoom(room.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Room Modal */}
      {showAdd && (
        <Modal title="Add Room" subtitle="New Entry" onClose={() => setShowAdd(false)}
          footer={<><CancelBtn onClick={() => setShowAdd(false)} /><PrimaryBtn onClick={submitAdd} disabled={addBusy}>{addBusy ? "Saving…" : "Create Room"}</PrimaryBtn></>}>
          {roomFormFields(addForm, onAddChange, setAddForm)}
        </Modal>
      )}

      {/* Edit Room Modal */}
      {showEdit && (
        <Modal title="Edit Room" subtitle="Editing" onClose={() => setShowEdit(false)}
          footer={<><CancelBtn onClick={() => setShowEdit(false)} /><PrimaryBtn onClick={submitEdit} disabled={editBusy}>{editBusy ? "Saving…" : "Save Changes"}</PrimaryBtn></>}>
          {roomFormFields(editForm, onEditChange, setEditForm)}
          <label style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 10, cursor: "pointer" }}>
            <input type="checkbox" name="isAvailable" checked={editForm.isAvailable ?? true} onChange={onEditChange} style={{ width: 16, height: 16, accentColor: "#f59e0b" }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Available for booking</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>Uncheck to temporarily hide from guests</div>
            </div>
          </label>
        </Modal>
      )}

      {/* Image Manager Modal */}
      {imgRoom && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
          <div style={{ background: "#fff", borderRadius: 18, boxShadow: "0 24px 64px rgba(0,0,0,0.18)", width: "100%", maxWidth: 480, maxHeight: "92vh", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "22px 24px 18px", borderBottom: "1px solid #f3f4f6", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 4 }}>Gallery</div>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", margin: 0 }}>{imgRoom.name}</h2>
              </div>
              <button onClick={() => setImgRoom(null)} style={{ width: 32, height: 32, borderRadius: 8, background: "#f3f4f6", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6b7280", flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div style={{ overflow: "auto", flex: 1, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <Label>Add Image</Label>
                <ImageUploader onImageReady={setImgUrl} />
                {imgUrl && (
                  <button onClick={addImage} disabled={imgBusy} style={{ marginTop: 12, width: "100%", background: imgBusy ? "#d1d5db" : "#111827", color: "#fff", border: "none", padding: "10px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: imgBusy ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
                    {imgBusy ? "Saving…" : "Save Image"}
                  </button>
                )}
              </div>
              <div>
                <Label>Gallery ({roomImages.length})</Label>
                {imgLoading ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                    {[1,2,3].map(i => <div key={i} style={{ height: 88, borderRadius: 10, background: "#f3f4f6", animation: "dhPulse 1.4s infinite" }} />)}
                  </div>
                ) : roomImages.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "32px 0", border: "1.5px dashed #e5e7eb", borderRadius: 12, color: "#9ca3af", fontSize: 13 }}>No extra images yet.</div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                    {roomImages.map(img => (
                      <div key={img.id} style={{ position: "relative", borderRadius: 10, overflow: "hidden", border: "1px solid #f3f4f6" }}
                        onMouseEnter={e => e.currentTarget.querySelector(".img-del").style.opacity = "1"}
                        onMouseLeave={e => e.currentTarget.querySelector(".img-del").style.opacity = "0"}
                      >
                        <img src={img.imageUrl} alt="" loading="lazy" decoding="async" style={{ width: "100%", height: 88, objectFit: "cover", display: "block" }} />
                        <button className="img-del" onClick={() => deleteImage(img.id)}
                          style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", color: "#fff", border: "none", fontSize: 12, fontWeight: 600, cursor: "pointer", opacity: 0, transition: "opacity .15s", fontFamily: "inherit" }}>
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
