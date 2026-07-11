import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import roomService from "../../../Admin/Services/roomService";
import bookingService from "../../../Admin/Services/bookingService";

const inputCls = "w-full border border-gray-200 bg-white px-3 py-2.5 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition";

function PriceEstimate({ checkIn, checkOut, room }) {
  if (!checkIn || !checkOut || !room) return null;
  const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
  if (nights <= 0) return null;
  const price = room.pricePerNight || room.price || 0;
  return (
    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">€{price} × {nights} night{nights !== 1 ? "s" : ""}</span>
        <span className="text-xl font-black text-amber-600">€{(price * nights).toLocaleString()}</span>
      </div>
      <p className="text-xs text-gray-400 mt-1">Estimated total — confirmed on check-in</p>
    </div>
  );
}

export default function BookingInquiry() {
  const { roomId }      = useParams();
  const navigate        = useNavigate();
  const [searchParams]  = useSearchParams();

  const [room, setRoom]               = useState(null);
  const [roomLoading, setRoomLoading] = useState(true);
  const [submitting, setSubmitting]   = useState(false);
  const [error, setError]             = useState("");
  const [success, setSuccess]         = useState(false);

  const [fullName, setFullName]         = useState("");
  const [email, setEmail]               = useState("");
  const [phoneNumber, setPhoneNumber]   = useState("");
  // Pre-fill dates from URL params (passed from /rooms date filter)
  const [checkIn, setCheckIn]   = useState(searchParams.get("checkIn")  || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [message, setMessage]   = useState("");

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    roomService.getRoomById(roomId)
      .then((d) => { if (d.success) setRoom(d.room || null); })
      .catch(() => setError("Failed to load room details."))
      .finally(() => setRoomLoading(false));
  }, [roomId]);

  const validate = () => {
    if (!fullName.trim())   return "Please enter your full name.";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email address.";
    if (!phoneNumber.trim()) return "Please enter your phone number.";
    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn))
      return "Check-out date must be after check-in.";
    return null;
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) { setError(err); return; }
    setSubmitting(true);
    setError("");
    try {
      const res = await bookingService.addBooking({
        roomId:       Number(roomId),
        fullName:     fullName.trim(),
        email:        email.trim(),
        phoneNumber:  phoneNumber.trim(),
        message:      message.trim() || null,
        checkInDate:  checkIn  || null,
        checkOutDate: checkOut || null,
      });
      if (res?.success) {
        setSuccess(true);
        setTimeout(() => navigate("/"), 3500);
      } else {
        setError(res?.message || "Failed to submit. Please try again.");
      }
    } catch {
      setError("A network error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Booking Submitted!</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-2">
            Thank you, <strong>{fullName}</strong>! We've received your request
            {room ? <> for <strong>{room.name}</strong></> : ""}.
          </p>
          <p className="text-gray-400 text-sm mb-1">We'll confirm within 10 minutes.</p>
          <p className="text-xs text-gray-300 mt-4">Redirecting to homepage…</p>
        </div>
      </div>
    );
  }

  return (
    <section className="max-w-2xl mx-auto px-6 py-16">
      <button onClick={() => navigate("/rooms")}
        className="flex items-center gap-2 text-amber-600 hover:text-amber-700 text-sm font-medium mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        Back to rooms
      </button>

      {roomLoading ? (
        <div className="bg-gray-100 rounded-2xl h-24 animate-pulse mb-8"/>
      ) : room ? (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-8 flex items-center gap-4">
          <img
            src={room.imageUrl || "https://placehold.co/80x56/fef3c7/d97706?text=Room"}
            alt={room.name}
            className="w-20 h-14 object-cover rounded-xl border border-amber-100 flex-shrink-0"
            loading="lazy"
            decoding="async"
            onError={(e) => { e.target.src = "https://placehold.co/80x56/fef3c7/d97706?text=Room"; }}
          />
          <div className="min-w-0">
            <p className="font-black text-gray-900 truncate">{room.name}</p>
            {room.roomType && <p className="text-xs text-amber-600 font-semibold">{room.roomType}</p>}
            <p className="text-amber-600 font-bold text-sm">
              €{Number(room.pricePerNight || room.price || 0).toLocaleString()}/night
            </p>
          </div>
        </div>
      ) : null}

      <div className="mb-8">
        <p className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-2">Reservation</p>
        <h1 className="text-3xl font-black text-gray-900">Book This Room</h1>
        <p className="text-gray-400 text-sm mt-2">
          Fill in your details and we'll confirm your reservation within 10 minutes.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm flex items-start gap-2">
          <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
          </svg>
          {error}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}
              placeholder="John Smith" autoComplete="name" autoFocus className={inputCls}/>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com" autoComplete="email" className={inputCls}/>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Phone Number *</label>
          <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+355 69 123 4567" autoComplete="tel" className={inputCls}/>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Check-in Date</label>
            <input type="date" min={today} value={checkIn}
              onChange={(e) => { setCheckIn(e.target.value); if (error) setError(""); }}
              className={inputCls}/>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Check-out Date</label>
            <input type="date" min={checkIn || today} value={checkOut}
              onChange={(e) => { setCheckOut(e.target.value); if (error) setError(""); }}
              className={inputCls}/>
          </div>
        </div>

        <PriceEstimate checkIn={checkIn} checkOut={checkOut} room={room}/>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Special Requests</label>
          <textarea rows="4" value={message} onChange={(e) => setMessage(e.target.value)}
            placeholder="Any special requests, dietary needs, or questions…"
            className={`${inputCls} resize-none`}/>
        </div>

        <button onClick={handleSubmit} disabled={submitting}
          className="w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
          {submitting ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Submitting…
            </>
          ) : "Submit Booking Request"}
        </button>
      </div>
    </section>
  );
}
