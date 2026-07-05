"use client";

import { useEffect, useState } from "react";
import BasculeTheme from "./BasculeTheme";

export default function BarreSup() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const texte = new Date().toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    setDate(texte.charAt(0).toUpperCase() + texte.slice(1));
  }, []);

  return (
    <div className="barre-sup">
      <div className="conteneur">
        <span className="date-jour">{date}</span>
        <span>
          <span className="point-direct"></span>En direct — l&apos;information en
          continu
        </span>
        <span className="reseaux">
          <BasculeTheme />
          <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
          <a href="#" aria-label="X (Twitter)"><i className="fab fa-x-twitter"></i></a>
          <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
          <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
        </span>
      </div>
    </div>
  );
}
