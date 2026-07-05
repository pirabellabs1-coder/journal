"use client";

import { useEffect, useState } from "react";
import {
  getCommentaires,
  posterCommentaire,
  type Commentaire,
} from "@/lib/api";

function dateRelative(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  const diffH = Math.round((Date.now() - d.getTime()) / 3600000);
  if (diffH < 1) return "À l'instant";
  if (diffH < 24) return `Il y a ${diffH} h`;
  const diffJ = Math.round(diffH / 24);
  if (diffJ === 1) return "Hier";
  if (diffJ < 30) return `Il y a ${diffJ} jours`;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function initiales(nom: string): string {
  return nom.trim().slice(0, 2).toUpperCase();
}

export default function Commentaires({ slug }: { slug: string }) {
  const [liste, setListe] = useState<Commentaire[]>([]);
  const [auteur, setAuteur] = useState("");
  const [contenu, setContenu] = useState("");
  const [message, setMessage] = useState("");
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    getCommentaires(slug).then(setListe);
  }, [slug]);

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    if (!auteur.trim() || !contenu.trim()) return;
    setEnvoi(true);
    const res = await posterCommentaire(slug, auteur.trim(), contenu.trim());
    setMessage(res.message);
    if (res.ok && res.commentaire) {
      setListe((l) => [res.commentaire!, ...l]);
      setContenu("");
    }
    setEnvoi(false);
  }

  return (
    <section className="commentaires">
      <h2 className="commentaires-titre">
        <i className="far fa-comments"></i> Commentaires ({liste.length})
      </h2>

      <form className="commentaire-form" onSubmit={soumettre}>
        <div className="commentaire-form-ligne">
          <input
            type="text"
            placeholder="Votre nom"
            value={auteur}
            onChange={(e) => setAuteur(e.target.value)}
            maxLength={80}
            required
          />
        </div>
        <textarea
          placeholder="Partagez votre avis…"
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
          rows={3}
          maxLength={2000}
          required
        />
        <div className="commentaire-form-bas">
          <button type="submit" className="bouton-principal" disabled={envoi}>
            {envoi ? "Envoi…" : "Publier mon commentaire"}
          </button>
          {message && <span className="commentaire-message">{message}</span>}
        </div>
      </form>

      <div className="commentaire-liste">
        {liste.length === 0 ? (
          <p className="aucun-resultat">
            Soyez le premier à réagir à cet article.
          </p>
        ) : (
          liste.map((c) => (
            <article key={c.id} className="commentaire">
              <div className="commentaire-avatar">{initiales(c.auteur)}</div>
              <div className="commentaire-corps">
                <div className="commentaire-entete">
                  <strong>{c.auteur}</strong>
                  <span className="commentaire-date">{dateRelative(c.dateCreation)}</span>
                </div>
                <p>{c.contenu}</p>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
