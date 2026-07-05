"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  basculerCommentaire,
  listerCommentaires,
  supprimerCommentaire,
  type CommentaireAdmin,
} from "@/lib/admin";
import AdminGuard from "../AdminGuard";
import AdminChrome from "../AdminChrome";

function dateLisible(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function Moderation() {
  const [liste, setListe] = useState<CommentaireAdmin[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [filtre, setFiltre] = useState<"tous" | "visibles" | "masques">("tous");

  const charger = useCallback(async () => {
    setChargement(true);
    try {
      setListe(await listerCommentaires());
      setErreur("");
    } catch {
      setErreur("Impossible de charger les commentaires.");
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    charger();
  }, [charger]);

  async function basculer(id: number) {
    try {
      await basculerCommentaire(id);
      setListe((l) => l.map((c) => (c.id === id ? { ...c, approuve: !c.approuve } : c)));
    } catch {
      alert("Action impossible.");
    }
  }

  async function supprimer(id: number) {
    if (!confirm("Supprimer ce commentaire ?")) return;
    try {
      await supprimerCommentaire(id);
      setListe((l) => l.filter((c) => c.id !== id));
    } catch {
      alert("La suppression a échoué.");
    }
  }

  const filtres = liste.filter((c) =>
    filtre === "tous" ? true : filtre === "visibles" ? c.approuve : !c.approuve
  );

  return (
    <main className="admin-page">
      <div className="admin-entete">
        <div>
          <h1>Commentaires</h1>
          <p>{liste.length} commentaire{liste.length > 1 ? "s" : ""} au total.</p>
        </div>
        <div className="filtre-onglets">
          {(["tous", "visibles", "masques"] as const).map((f) => (
            <button
              key={f}
              className={filtre === f ? "actif" : ""}
              onClick={() => setFiltre(f)}
            >
              {f === "tous" ? "Tous" : f === "visibles" ? "Visibles" : "Masqués"}
            </button>
          ))}
        </div>
      </div>

      {erreur && <p className="admin-erreur">{erreur}</p>}
      {chargement ? (
        <p>Chargement…</p>
      ) : filtres.length === 0 ? (
        <p className="aucun-resultat">Aucun commentaire dans cette catégorie.</p>
      ) : (
        <div className="moderation-liste">
          {filtres.map((c) => (
            <div key={c.id} className={`moderation-carte${c.approuve ? "" : " masque"}`}>
              <div className="moderation-haut">
                <strong>{c.auteur}</strong>
                <span className="moderation-date">{dateLisible(c.dateCreation)}</span>
                {!c.approuve && <span className="badge-masque">Masqué</span>}
              </div>
              <p className="moderation-texte">{c.contenu}</p>
              <div className="moderation-bas">
                <Link href={`/article/${c.slugArticle}`} className="moderation-article">
                  <i className="fas fa-newspaper"></i> {c.titreArticle}
                </Link>
                <div className="moderation-actions">
                  <button className="admin-action-modif" onClick={() => basculer(c.id)}>
                    {c.approuve ? "Masquer" : "Afficher"}
                  </button>
                  <button className="admin-action-suppr" onClick={() => supprimer(c.id)}>
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default function PageCommentaires() {
  return (
    <AdminGuard>
      <AdminChrome active="commentaires">
        <Moderation />
      </AdminChrome>
    </AdminGuard>
  );
}
