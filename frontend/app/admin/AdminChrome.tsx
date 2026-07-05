"use client";

import Link from "next/link";
import { useState } from "react";
import { useDeconnexion } from "./AdminGuard";

type Onglet = "dashboard" | "articles" | "commentaires" | "collaborateurs" | "abonnes";

const LIENS: { cle: Onglet; libelle: string; href: string; icone: string }[] = [
  { cle: "dashboard", libelle: "Tableau de bord", href: "/admin", icone: "fa-chart-line" },
  { cle: "articles", libelle: "Articles", href: "/admin/articles", icone: "fa-newspaper" },
  { cle: "commentaires", libelle: "Commentaires", href: "/admin/commentaires", icone: "fa-comments" },
  { cle: "collaborateurs", libelle: "Collaborateurs", href: "/admin/collaborateurs", icone: "fa-users" },
  { cle: "abonnes", libelle: "Abonnés", href: "/admin/abonnes", icone: "fa-envelope-open-text" },
];

export default function AdminChrome({
  active,
  children,
}: {
  active: Onglet;
  children: React.ReactNode;
}) {
  const deconnecter = useDeconnexion();
  const [ouvert, setOuvert] = useState(false);
  const fermer = () => setOuvert(false);

  return (
    <div className="admin-app">
      <div
        className={`admin-overlay${ouvert ? " visible" : ""}`}
        onClick={fermer}
      ></div>

      <aside className={`admin-sidebar${ouvert ? " ouvert" : ""}`}>
        <Link href="/admin" className="admin-marque" onClick={fermer}>
          AFRI<span className="vox">VOX</span>
          <span className="admin-marque-sub">Admin</span>
        </Link>
        <nav className="admin-nav">
          {LIENS.map((l) => (
            <Link
              key={l.cle}
              href={l.href}
              onClick={fermer}
              className={`admin-nav-lien${active === l.cle ? " actif" : ""}`}
            >
              <i className={`fas ${l.icone}`}></i>
              {l.libelle}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-bas">
          <Link href="/" className="admin-nav-lien">
            <i className="fas fa-arrow-up-right-from-square"></i>
            Voir le site
          </Link>
          <button onClick={deconnecter} className="admin-nav-lien admin-nav-deco">
            <i className="fas fa-right-from-bracket"></i>
            Se déconnecter
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-mobile-bar">
          <button
            className="admin-burger"
            aria-label="Ouvrir le menu"
            onClick={() => setOuvert((v) => !v)}
          >
            <i className="fas fa-bars"></i>
          </button>
          <Link href="/admin" className="admin-marque">
            AFRI<span className="vox">VOX</span>
            <span className="admin-marque-sub">Admin</span>
          </Link>
        </header>
        <div className="admin-contenu">{children}</div>
      </div>
    </div>
  );
}
