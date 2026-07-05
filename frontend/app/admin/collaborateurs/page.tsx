"use client";

import { useCallback, useEffect, useState } from "react";
import { RUBRIQUES_STATIQUES } from "@/lib/api";
import {
  creerCollaborateur,
  listerCollaborateurs,
  modifierCollaborateur,
  supprimerCollaborateur,
  type Collaborateur,
  type CollaborateurForm,
} from "@/lib/admin";
import AdminGuard from "../AdminGuard";
import AdminChrome from "../AdminChrome";

const VIDE: CollaborateurForm = {
  nom: "",
  role: "",
  bio: "",
  courriel: "",
  rubrique: "",
  actif: true,
};

function initiales(nom: string): string {
  return nom
    .split(" ")
    .map((m) => m[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function GestionCollaborateurs() {
  const [liste, setListe] = useState<Collaborateur[]>([]);
  const [erreur, setErreur] = useState("");
  const [edition, setEdition] = useState<number | "nouveau" | null>(null);
  const [form, setForm] = useState<CollaborateurForm>(VIDE);

  const charger = useCallback(async () => {
    try {
      setListe(await listerCollaborateurs());
      setErreur("");
    } catch {
      setErreur("Impossible de charger les collaborateurs.");
    }
  }, []);

  useEffect(() => {
    charger();
  }, [charger]);

  function ouvrirNouveau() {
    setForm(VIDE);
    setEdition("nouveau");
  }

  function ouvrirEdition(c: Collaborateur) {
    setForm({
      nom: c.nom,
      role: c.role ?? "",
      bio: c.bio ?? "",
      courriel: c.courriel ?? "",
      rubrique: c.rubrique ?? "",
      actif: c.actif,
    });
    setEdition(c.id);
  }

  function maj<K extends keyof CollaborateurForm>(cle: K, valeur: CollaborateurForm[K]) {
    setForm((f) => ({ ...f, [cle]: valeur }));
  }

  async function enregistrer(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (edition === "nouveau") {
        await creerCollaborateur(form);
      } else if (typeof edition === "number") {
        await modifierCollaborateur(edition, form);
      }
      setEdition(null);
      charger();
    } catch {
      setErreur("L'enregistrement a échoué.");
    }
  }

  async function supprimer(id: number, nom: string) {
    if (!confirm(`Supprimer « ${nom} » de l'équipe ?`)) return;
    try {
      await supprimerCollaborateur(id);
      setListe((l) => l.filter((c) => c.id !== id));
    } catch {
      alert("La suppression a échoué.");
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-entete">
        <div>
          <h1>Collaborateurs</h1>
          <p>{liste.length} membre{liste.length > 1 ? "s" : ""} dans l&apos;équipe.</p>
        </div>
        <button className="bouton-principal" onClick={ouvrirNouveau}>
          + Nouveau collaborateur
        </button>
      </div>

      {erreur && <p className="admin-erreur">{erreur}</p>}

      {edition !== null && (
        <div className="admin-panneau collab-form">
          <h2 className="admin-panneau-titre">
            {edition === "nouveau" ? "Nouveau collaborateur" : "Modifier le collaborateur"}
          </h2>
          <form className="formulaire" onSubmit={enregistrer}>
            <div className="admin-form-ligne">
              <div>
                <label htmlFor="nom">Nom *</label>
                <input id="nom" required value={form.nom} onChange={(e) => maj("nom", e.target.value)} />
              </div>
              <div>
                <label htmlFor="role">Fonction</label>
                <input id="role" value={form.role} onChange={(e) => maj("role", e.target.value)} placeholder="ex. Journaliste Économie" />
              </div>
            </div>
            <div className="admin-form-ligne">
              <div>
                <label htmlFor="courriel">Courriel</label>
                <input id="courriel" type="email" value={form.courriel} onChange={(e) => maj("courriel", e.target.value)} />
              </div>
              <div>
                <label htmlFor="rubrique">Rubrique de prédilection</label>
                <select id="rubrique" value={form.rubrique} onChange={(e) => maj("rubrique", e.target.value)}>
                  <option value="">—</option>
                  {RUBRIQUES_STATIQUES.map((r) => (
                    <option key={r.slug} value={r.slug}>{r.libelle}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="bio">Biographie</label>
              <textarea id="bio" rows={3} value={form.bio} onChange={(e) => maj("bio", e.target.value)} />
            </div>
            <label className="admin-checkbox">
              <input type="checkbox" checked={form.actif} onChange={(e) => maj("actif", e.target.checked)} />
              Membre actif
            </label>
            <div className="admin-form-boutons">
              <button type="submit" className="bouton-principal">Enregistrer</button>
              <button type="button" className="admin-btn-annuler" onClick={() => setEdition(null)}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="collab-grille">
        {liste.map((c) => (
          <div key={c.id} className="collab-carte">
            <div className="collab-haut">
              <div className="collab-avatar">{initiales(c.nom)}</div>
              <div>
                <strong>{c.nom}</strong>
                <span className="collab-role">{c.role}</span>
              </div>
              {!c.actif && <span className="collab-inactif">Inactif</span>}
            </div>
            {c.bio && <p className="collab-bio">{c.bio}</p>}
            <div className="collab-meta">
              <span><i className="fas fa-newspaper"></i> {c.nombreArticles} article{c.nombreArticles > 1 ? "s" : ""}</span>
              {c.courriel && <span><i className="fas fa-envelope"></i> {c.courriel}</span>}
            </div>
            <div className="collab-actions">
              <button className="admin-action-modif" onClick={() => ouvrirEdition(c)}>Modifier</button>
              <button className="admin-action-suppr" onClick={() => supprimer(c.id, c.nom)}>Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default function PageCollaborateurs() {
  return (
    <AdminGuard>
      <AdminChrome active="collaborateurs">
        <GestionCollaborateurs />
      </AdminChrome>
    </AdminGuard>
  );
}
