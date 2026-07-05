"use client";

import { useEffect } from "react";

// Identifiant éditeur AdSense, ex. "ca-pub-1234567890123456".
// À définir dans .env.local via NEXT_PUBLIC_ADSENSE_CLIENT une fois le
// compte Google AdSense approuvé.
const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

interface Props {
  /** Identifiant de bloc publicitaire créé dans l'interface AdSense. */
  slot?: string;
  /** Classe de mise en forme : "pub-banniere", "pub-carre" ou "pub-article". */
  variante?: "pub-banniere" | "pub-carre" | "pub-article";
  /** Format AdSense ("auto" par défaut). */
  format?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function EmplacementPub({
  slot,
  variante = "pub-banniere",
  format = "auto",
}: Props) {
  const actif = Boolean(CLIENT && slot);

  useEffect(() => {
    if (!actif) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Le script AdSense n'est peut-être pas encore chargé.
    }
  }, [actif]);

  // Tant qu'AdSense n'est pas configuré, on affiche un espace réservé
  // pour visualiser l'emplacement pendant le développement.
  if (!actif) {
    return (
      <div className={`pub ${variante}`}>
        <span>Emplacement publicitaire</span>
      </div>
    );
  }

  return (
    <div className={`pub ${variante}`} style={{ border: "none", background: "transparent" }}>
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%" }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
}
