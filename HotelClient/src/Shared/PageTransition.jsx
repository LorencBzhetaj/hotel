import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function PageTransition({ children }) {
  const location = useLocation();
  const ref       = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reset without transition so the re-render starts invisible
    el.style.transition = "none";
    el.style.opacity    = "0";
    el.style.transform  = "translateY(10px)";

    // One rAF to let the browser paint the reset state, then animate in
    const raf = requestAnimationFrame(() => {
      if (!ref.current) return;
      ref.current.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      ref.current.style.opacity    = "1";
      ref.current.style.transform  = "translateY(0)";
    });

    return () => cancelAnimationFrame(raf);
  }, [location.pathname]);

  return (
    <div ref={ref} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
