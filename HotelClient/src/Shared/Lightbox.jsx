import { useEffect } from "react";

export default function Lightbox({ imageUrl, roomName, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 99999,
        background: "rgba(0,0,0,0.92)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "16px",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "fixed", top: "16px", right: "16px",
          width: "40px", height: "40px",
          background: "rgba(255,255,255,0.15)", border: "none",
          borderRadius: "50%", color: "white", fontSize: "20px",
          cursor: "pointer", display: "flex", alignItems: "center",
          justifyContent: "center", zIndex: 100000,
        }}
        aria-label="Close"
      >✕</button>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "100%", maxHeight: "85vh", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}
      >
        <img
          src={imageUrl}
          alt={roomName}
          style={{ maxWidth: "100%", maxHeight: "80vh", width: "auto", height: "auto", objectFit: "contain", borderRadius: "12px", display: "block" }}
        />
        {roomName && (
          <p style={{ color: "white", fontWeight: 600, fontSize: "15px", textAlign: "center", margin: 0 }}>{roomName}</p>
        )}
      </div>
    </div>
  );
}
