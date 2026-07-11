import { useState, useRef } from "react";

export default function ImageUploader({ onImageReady }) {
  const [url, setUrl] = useState("");
  const [preview, setPreview] = useState(null);
  const [toast, setToast] = useState(false);
  const fileRef = useRef();

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const confirmUrl = () => {
    const trimmed = url.trim();
    if (!trimmed) return;
    setPreview(trimmed);
    onImageReady(trimmed);
    setUrl("");
    showToast();
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      onImageReady(reader.result);
      showToast();
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const clear = () => {
    setPreview(null);
    onImageReady("");
  };

  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
      {toast && (
        <div className="bg-green-50 border-b border-green-200 px-4 py-2 flex items-center gap-2">
          <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span className="text-green-700 text-sm font-medium">Image added successfully</span>
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
      <div className="flex border-b border-gray-100">
        <button type="button" onClick={() => { fileRef.current.removeAttribute("capture"); fileRef.current.click(); }}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-600 hover:bg-amber-50 hover:text-amber-600 transition-colors border-r border-gray-100">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
          </svg>
          Choose from Gallery
        </button>
        <button type="button" onClick={() => { fileRef.current.setAttribute("capture", "environment"); fileRef.current.click(); }}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-600 hover:bg-amber-50 hover:text-amber-600 transition-colors">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>
          </svg>
          Take Photo
        </button>
      </div>
      <div className="p-3">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Or paste a URL</p>
        <div className="flex gap-2">
          <input type="url" placeholder="https://example.com/image.jpg" value={url}
            onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === "Enter" && confirmUrl()}
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          <button type="button" onClick={confirmUrl}
            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap">
            Add
          </button>
        </div>
        {preview && (
          <div className="mt-3 flex items-center gap-3 bg-gray-50 rounded-lg p-2">
            <img src={preview} alt="preview" className="w-16 h-12 object-cover rounded-lg border border-gray-200 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-400 truncate">{preview.startsWith("data:") ? "Uploaded from device" : preview}</p>
              <p className="text-xs text-green-600 font-medium mt-0.5">Ready to save</p>
            </div>
            <button type="button" onClick={clear}
              className="w-6 h-6 bg-red-100 hover:bg-red-500 text-red-400 hover:text-white rounded-full text-xs flex items-center justify-center transition-colors flex-shrink-0">✕</button>
          </div>
        )}
      </div>
    </div>
  );
}
