export default function WhatsApp() {
  return (
    <a
      href="https://wa.me/355697536334"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 9999,
        width: 52, height: 52, borderRadius: "50%",
        background: "#25d366", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        transition: "transform .2s, box-shadow .2s",
        textDecoration: "none",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform  = "scale(1.1)";
        e.currentTarget.style.boxShadow  = "0 6px 28px rgba(37,211,102,0.55)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform  = "scale(1)";
        e.currentTarget.style.boxShadow  = "0 4px 20px rgba(37,211,102,0.4)";
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" width="24" height="24">
        <path d="M13.601 2.326A7.854 7.854 0 008.007 0C3.589 0 .012 3.577.01 7.995c0 1.41.366 2.79 1.057 4.012L0 16l4.092-1.07a7.96 7.96 0 003.915 1.003h.003c4.418 0 7.995-3.577 7.997-7.995a7.91 7.91 0 00-2.406-5.612zM8.01 14.5a6.51 6.51 0 01-3.323-.91l-.238-.14-2.427.636.647-2.368-.154-.244a6.52 6.52 0 01-.998-3.48c.002-3.6 2.93-6.528 6.531-6.528a6.49 6.49 0 014.616 1.912 6.475 6.475 0 011.915 4.614c-.003 3.6-2.93 6.528-6.53 6.528zm3.572-4.893c-.195-.098-1.152-.568-1.33-.633-.178-.065-.308-.098-.438.098-.13.195-.503.633-.617.763-.113.13-.227.146-.422.049-.195-.098-.823-.303-1.567-.967-.579-.516-.97-1.152-1.084-1.347-.113-.195-.012-.3.085-.397.087-.086.195-.227.292-.341.098-.113.13-.195.195-.325.065-.13.033-.244-.016-.341-.049-.098-.438-1.056-.6-1.447-.158-.38-.319-.329-.438-.335l-.372-.007c-.13 0-.341.049-.52.244-.178.195-.682.666-.682 1.626s.698 1.887.796 2.017c.098.13 1.373 2.095 3.328 2.936.465.201.828.321 1.11.411.466.148.89.127 1.226.077.374-.056 1.152-.47 1.315-.924.162-.454.162-.844.113-.924-.049-.081-.178-.13-.373-.227z"/>
      </svg>
    </a>
  );
}
