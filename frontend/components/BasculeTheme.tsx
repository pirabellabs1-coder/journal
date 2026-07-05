"use client";

import { useEffect, useState } from "react";

// Bascule clair / sombre, mémorisée dans le navigateur.
export default function BasculeTheme() {
  const [sombre, setSombre] = useState(false);

  useEffect(() => {
    const actuel = document.documentElement.dataset.theme === "dark";
    setSombre(actuel);
  }, []);

  function basculer() {
    const nouveau = sombre ? "light" : "dark";
    document.documentElement.dataset.theme = nouveau;
    try {
      localStorage.setItem("afrivox-theme", nouveau);
    } catch {}
    setSombre(!sombre);
  }

  return (
    <button
      className="bascule-theme"
      onClick={basculer}
      aria-label={sombre ? "Passer en mode clair" : "Passer en mode sombre"}
      title={sombre ? "Mode clair" : "Mode sombre"}
    >
      <i className={sombre ? "fas fa-sun" : "fas fa-moon"}></i>
    </button>
  );
}
