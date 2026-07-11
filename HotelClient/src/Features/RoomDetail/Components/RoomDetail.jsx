import { useState, useEffect, useMemo, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import roomService from "../../../Admin/Services/roomService";
import roomImageService from "../../../Admin/Services/roomImageService";
import Lightbox from "../../../Shared/Lightbox";
import { useLang } from "../../../Shared/useLang";

export default function RoomDetail() {
  const { roomId } = useParams();
  const navigate   = useNavigate();
  const { t }      = useLang();

  const [room, setRoom]         = useState(null);
  const [images, setImages]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [lightbox, setLightbox] = useState(null);
  const [activeImg, setActiveImg] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [roomData, imgData] = await Promise.all([
          roomService.getRoomById(roomId),
          roomImageService.getImages(roomId),
        ]);
        if (cancelled) return;
        if (roomData.success && roomData.room) {
          setRoom(roomData.room);
          if (roomData.room.imageUrl) setActiveImg(roomData.room.imageUrl);
        }
        if (imgData.success) setImages(imgData.images || []);
      } catch (err) {
        if (!cancelled) console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [roomId]);

  const allImages = useMemo(
    () => {
      const base = room && room.imageUrl ? [{ id: 0, imageUrl: room.imageUrl }] : [];
      return [...base, ...images].filter((img) => !!img.imageUrl);
    },
    [room, images]
  );

  // Fix: use correct field names from the server DTO
  const specs = useMemo(() => room ? [
    { label: "Room Type",  value: room.roomType,                                icon: "🏷️" },
    { label: "Max Guests", value: room.maxGuests ? `${room.maxGuests} guests` : null, icon: "👥" },
    { label: "Price",      value: `€${Number(room.pricePerNight || room.price)?.toLocaleString()}/night`, icon: "💶" },
    { label: "Status",     value: room.isAvailable !== false ? "Available" : "Unavailable", icon: "✅" },
  ] : [], [room]);

  const handleBook          = useCallback(() => navigate(`/booking/${room?.id}`), [navigate, room]);
  const handleBack          = useCallback(() => navigate("/rooms"), [navigate]);
  const handleOpenLightbox  = useCallback(() => setLightbox(activeImg), [activeImg]);
  const handleCloseLightbox = useCallback(() => setLightbox(null), []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-8 py-16 animate-pulse">
        <div className="h-4 w-24 bg-gray-200 rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-3">
            <div className="h-80 bg-gray-200 rounded-2xl" />
            <div className="flex gap-2">{[1,2,3].map(i => <div key={i} className="h-16 w-20 bg-gray-200 rounded-lg" />)}</div>
          </div>
          <div className="space-y-4">
            <div className="h-6 w-24 bg-gray-200 rounded" />
            <div className="h-8 w-48 bg-gray-200 rounded" />
            <div className="h-12 w-32 bg-gray-200 rounded" />
            <div className="grid grid-cols-2 gap-3">
              {[1,2,3,4].map(i => <div key={i} className="h-20 bg-gray-200 rounded-xl" />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="max-w-5xl mx-auto px-8 py-16 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </div>
        <p className="text-gray-700 text-lg font-semibold mb-1">Room not found</p>
        <p className="text-gray-400 text-sm mb-6">This room may have been removed or doesn't exist.</p>
        <Link to="/rooms" className="inline-flex items-center gap-1.5 text-amber-600 hover:text-amber-700 font-medium text-sm transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          Back to rooms
        </Link>
      </div>
    );
  }

  return (
    <>
      {lightbox && <Lightbox imageUrl={lightbox} roomName={room.name} onClose={handleCloseLightbox} />}

      <section className="w-full bg-white text-gray-900 min-h-screen">
        <div className="max-w-5xl mx-auto px-8 py-16">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-10">
            <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/rooms" className="hover:text-amber-600 transition-colors">Rooms</Link>
            <span>/</span>
            <span className="text-gray-700 font-medium">{room.name}</span>
          </nav>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Image gallery */}
            <div>
              <div
                className="relative rounded-2xl overflow-hidden cursor-zoom-in group mb-3 bg-gray-100"
                onClick={handleOpenLightbox}
              >
                <img
                  src={activeImg || "https://placehold.co/600x400/f3f4f6/9ca3af?text=No+Image"}
                  alt={room.name}
                  loading="eager"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = "https://placehold.co/600x400/f3f4f6/9ca3af?text=No+Image"; }}
                />
                <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                  </svg>
                  Enlarge
                </div>
                {room.isAvailable === false && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    Unavailable
                  </div>
                )}
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-2 flex-wrap">
                  {allImages.map((img, i) => (
                    <button
                      key={img.id ?? i}
                      onClick={() => setActiveImg(img.imageUrl)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeImg === img.imageUrl ? "border-amber-600 shadow-md" : "border-gray-200 hover:border-amber-400"}`}
                    >
                      <img src={img.imageUrl} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Room info */}
            <div>
              {room.roomType && (
                <span className="inline-block bg-amber-50 text-amber-600 border border-amber-100 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {room.roomType}
                </span>
              )}
              <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">{room.name}</h1>
              <div className="text-4xl font-black text-amber-600 mb-8">
                €{Number(room.pricePerNight || room.price)?.toLocaleString()}
                <span className="text-lg font-medium text-gray-400">/night</span>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {specs.map((s) => (
                  <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1 font-medium">{s.label}</p>
                    <p className={`text-sm font-bold ${s.label === "Status" && room.isAvailable === false ? "text-red-500" : "text-gray-900"}`}>
                      {s.value || "—"}
                    </p>
                  </div>
                ))}
              </div>

              {/* Description */}
              {room.description && (
                <div className="mb-8">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">About this room</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{room.description}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleBook}
                  disabled={room.isAvailable === false}
                  className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white font-semibold py-3.5 rounded-xl"
                >
                  {room.isAvailable === false ? "Not Available" : "Book Now"}
                </button>
                <a
                  href="tel:+355697536334"
                  className="flex items-center gap-2 px-5 py-3.5 border border-gray-200 hover:border-amber-600 hover:text-amber-600 rounded-xl text-sm font-medium text-gray-700 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.4 2 2 0 0 1 3.62 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6 6l.82-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
                  </svg>
                  Call Us
                </a>
              </div>

              <button
                onClick={handleBack}
                className="mt-5 text-sm text-gray-400 hover:text-amber-600 transition-colors flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
                Back to all rooms
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
