import { useState, useEffect } from "react";
import { translations } from "./translations";

export function useLang() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");

  useEffect(() => {
    const handler = (e) => setLang(e.detail);
    window.addEventListener("langchange", handler);
    return () => window.removeEventListener("langchange", handler);
  }, []);

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;
  return { lang, t };
}
