"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { RUBRIQUES_STATIQUES } from "@/lib/api";

export default function Entete() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [requete, setRequete] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  function lancerRecherche(e: React.FormEvent) {
    e.preventDefault();
    const q = requete.trim();
    if (q) {
      router.push(`/recherche?q=${encodeURIComponent(q)}`);
      setRechercheOuverte(false);
      setRequete("");
    }
  }

  return (
    <header className="entete">
      <div className="conteneur entete-inner">
        <Link href="/" className="logo" aria-label="AFRIVOX, accueil">
          AFRI<span className="vox">VOX</span>
          <span className="logo-badge">INFO</span>
        </Link>

        <nav className="nav-principale" aria-label="Navigation principale">
          <Link href="/" className={pathname === "/" ? "actif" : ""}>
            Accueil
          </Link>
          {RUBRIQUES_STATIQUES.map((r) => (
            <Link
              key={r.slug}
              href={`/rubrique/${r.slug}`}
              className={pathname === `/rubrique/${r.slug}` ? "actif" : ""}
            >
              {r.libelle}
            </Link>
          ))}
          <Link href="/equipe" className={pathname === "/equipe" ? "actif" : ""}>
            Équipe
          </Link>
        </nav>

        <div className="entete-actions">
          <button
            className="btn-recherche"
            aria-label="Rechercher"
            onClick={() => setRechercheOuverte((v) => !v)}
          >
            <i className="fas fa-magnifying-glass"></i>
          </button>
          <button
            className="btn-burger"
            aria-label="Ouvrir le menu"
            onClick={() => setMenuOuvert((v) => !v)}
          >
            <i className={menuOuvert ? "fas fa-times" : "fas fa-bars"}></i>
          </button>
        </div>
      </div>

      <nav
        className={`nav-mobile${menuOuvert ? " ouvert" : ""}`}
        aria-label="Navigation mobile"
      >
        <Link href="/" onClick={() => setMenuOuvert(false)}>
          Accueil
        </Link>
        {RUBRIQUES_STATIQUES.map((r) => (
          <Link
            key={r.slug}
            href={`/rubrique/${r.slug}`}
            onClick={() => setMenuOuvert(false)}
          >
            {r.libelle}
          </Link>
        ))}
        <Link href="/equipe" onClick={() => setMenuOuvert(false)}>
          Équipe
        </Link>
      </nav>

      <div className={`zone-recherche${rechercheOuverte ? " ouvert" : ""}`}>
        <div className="conteneur">
          <form onSubmit={lancerRecherche}>
            <input
              type="search"
              placeholder="Rechercher un article…"
              aria-label="Rechercher un article"
              value={requete}
              onChange={(e) => setRequete(e.target.value)}
            />
            <button type="submit">Rechercher</button>
          </form>
        </div>
      </div>
    </header>
  );
}
