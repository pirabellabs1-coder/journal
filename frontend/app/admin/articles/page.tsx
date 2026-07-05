"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { ArticleResume } from "@/lib/types";
import { listerArticles, supprimerArticle } from "@/lib/admin";
import AdminGuard from "../AdminGuard";
import AdminChrome from "../AdminChrome";

function ListeArticles() {
  const [articles, setArticles] = useState<ArticleResume[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [filtre, setFiltre] = useState("");

  const charger = useCallback(async () => {
    setChargement(true);
    try {
      setArticles(await listerArticles());
      setErreur("");
    } catch {
      setErreur("Impossible de charger les articles. Le backend est-il démarré ?");
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    charger();
  }, [charger]);

  async function supprimer(id: number, titre: string) {
    if (!confirm(`Supprimer définitivement « ${titre} » ?`)) return;
    try {
      await supprimerArticle(id);
      setArticles((liste) => liste.filter((a) => a.id !== id));
    } catch {
      alert("La suppression a échoué.");
    }
  }

  const filtres = articles.filter((a) =>
    a.titre.toLowerCase().includes(filtre.toLowerCase())
  );

  return (
    <main className="admin-page">
      <div className="admin-entete">
        <div>
          <h1>Articles</h1>
          <p>{articles.length} article{articles.length > 1 ? "s" : ""} au total.</p>
        </div>
        <Link href="/admin/nouveau" className="bouton-principal">
          + Nouvel article
        </Link>
      </div>

      <input
        type="search"
        className="admin-filtre"
        placeholder="Filtrer par titre…"
        value={filtre}
        onChange={(e) => setFiltre(e.target.value)}
      />

      {erreur && <p className="admin-erreur">{erreur}</p>}
      {chargement ? (
        <p>Chargement…</p>
      ) : (
        <div className="admin-tableau-wrap">
          <table className="admin-tableau">
            <thead>
              <tr>
                <th>Titre</th>
                <th>Rubrique</th>
                <th>Auteur</th>
                <th>À la une</th>
                <th>Vues</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtres.map((a) => (
                <tr key={a.id}>
                  <td>
                    <Link href={`/article/${a.slug}`} className="admin-titre-cell">
                      {a.titre}
                    </Link>
                    {a.statut === "BROUILLON" && (
                      <span className="badge-brouillon">Brouillon</span>
                    )}
                  </td>
                  <td>{a.rubrique.libelle}</td>
                  <td>{a.auteur}</td>
                  <td>{a.vedette ? "★" : "—"}</td>
                  <td>{a.nombreVues.toLocaleString("fr-FR")}</td>
                  <td className="admin-actions">
                    <Link href={`/admin/modifier/${a.id}`} className="admin-action-modif">
                      Modifier
                    </Link>
                    <button
                      onClick={() => supprimer(a.id, a.titre)}
                      className="admin-action-suppr"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
              {filtres.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "30px" }}>
                    Aucun article.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default function PageArticles() {
  return (
    <AdminGuard>
      <AdminChrome active="articles">
        <ListeArticles />
      </AdminChrome>
    </AdminGuard>
  );
}
