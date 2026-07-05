"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStats, type Stats } from "@/lib/admin";
import AdminGuard from "./AdminGuard";
import AdminChrome from "./AdminChrome";
import {
  CarteStat,
  GraphiqueBarres,
  GraphiqueDonut,
  type Barre,
} from "./Graphiques";

function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    getStats()
      .then(setStats)
      .catch(() =>
        setErreur("Impossible de charger les statistiques. Le backend est-il démarré ?")
      );
  }, []);

  if (erreur) return <p className="admin-erreur" style={{ padding: 30 }}>{erreur}</p>;
  if (!stats) return <p style={{ padding: 30 }}>Chargement…</p>;

  const barresArticles: Barre[] = stats.parRubrique.map((r) => ({
    label: r.rubrique.libelle,
    valeur: r.nombreArticles,
    couleur: r.rubrique.couleur,
  }));
  const donutVues: Barre[] = stats.parRubrique.map((r) => ({
    label: r.rubrique.libelle,
    valeur: r.nombreVues,
    couleur: r.rubrique.couleur,
  }));
  const topArticles: Barre[] = stats.topArticles.map((a) => ({
    label: a.titre.length > 42 ? a.titre.slice(0, 40) + "…" : a.titre,
    valeur: a.nombreVues,
    couleur: "#0b4f9c",
  }));

  return (
    <main className="admin-page">
      <div className="admin-entete">
        <div>
          <h1>Tableau de bord</h1>
          <p>Vue d&apos;ensemble de l&apos;activité éditoriale.</p>
        </div>
        <Link href="/admin/nouveau" className="bouton-principal">
          + Nouvel article
        </Link>
      </div>

      <div className="stat-grille">
        <CarteStat icone="fa-newspaper" valeur={stats.totalArticles} libelle="Articles publiés" />
        <CarteStat
          icone="fa-eye"
          valeur={stats.totalVues.toLocaleString("fr-FR")}
          libelle="Vues cumulées"
        />
        <CarteStat
          icone="fa-comments"
          valeur={stats.totalCommentaires}
          libelle="Commentaires"
        />
        <CarteStat
          icone="fa-envelope-open-text"
          valeur={stats.totalAbonnes}
          libelle="Abonnés newsletter"
        />
        <CarteStat icone="fa-users" valeur={stats.totalCollaborateurs} libelle="Collaborateurs" />
        <CarteStat icone="fa-star" valeur={stats.totalVedettes} libelle="Articles à la une" />
      </div>

      <div className="admin-graph-grille">
        <div className="admin-panneau">
          <h2 className="admin-panneau-titre">Articles par rubrique</h2>
          <GraphiqueBarres donnees={barresArticles} />
        </div>
        <div className="admin-panneau">
          <h2 className="admin-panneau-titre">Répartition des vues</h2>
          <GraphiqueDonut donnees={donutVues} />
        </div>
      </div>

      <div className="admin-panneau">
        <h2 className="admin-panneau-titre">Articles les plus lus</h2>
        <GraphiqueBarres donnees={topArticles} suffixe=" vues" />
      </div>
    </main>
  );
}

export default function PageAdmin() {
  return (
    <AdminGuard>
      <AdminChrome active="dashboard">
        <Dashboard />
      </AdminChrome>
    </AdminGuard>
  );
}
