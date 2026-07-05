"use client";

import { useEffect, useState } from "react";

// Barre de progression de lecture fixée en haut de la page.
export default function BarreProgression() {
  const [progression, setProgression] = useState(0);

  useEffect(() => {
    function calculer() {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgression(total > 0 ? (h.scrollTop / total) * 100 : 0);
    }
    calculer();
    window.addEventListener("scroll", calculer, { passive: true });
    window.addEventListener("resize", calculer);
    return () => {
      window.removeEventListener("scroll", calculer);
      window.removeEventListener("resize", calculer);
    };
  }, []);

  return (
    <div className="barre-progression" style={{ width: `${progression}%` }}></div>
  );
}
