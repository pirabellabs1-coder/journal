"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RUBRIQUES_STATIQUES } from "@/lib/api";
import {
  chargerArticle,
  creerArticle,
  modifierArticle,
  televerserImage,
  type ArticleForm,
} from "@/lib/admin";
import EditeurRiche from "./EditeurRiche";

const ICONES_SUGGEREES = [
  "fa-newspaper", "fa-earth-africa", "fa-globe", "fa-chart-line",
  "fa-futbol", "fa-music", "fa-microchip", "fa-building-columns",
  "fa-mobile-screen-button", "fa-bolt", "fa-city", "fa-seedling",
];

const VIDE: ArticleForm = {
  slug: "",
  titre: "",
  chapo: "",
  contenu: "",
  rubrique: "AFRIQUE",
  auteur: "Rédaction AFRIVOX",
  icone: "fa-newspaper",
  image: "",
  vedette: false,
  statut: "PUBLIE",
  etiquettes: "",
};

export default function FormulaireArticle({ id }: { id?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<ArticleForm>(VIDE);
  const [chargement, setChargement] = useState(Boolean(id));
  const [envoi, setEnvoi] = useState(false);
  const [envoiCouverture, setEnvoiCouverture] = useState(false);
  const [erreur, setErreur] = useState("");
  const champCouverture = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    chargerArticle(id)
      .then((a) =>
        setForm({
          slug: a.slug,
          titre: a.titre,
          chapo: a.chapo ?? "",
          contenu: a.contenu ?? "",
          rubrique: a.rubrique.code,
          auteur: a.auteur ?? "",
          icone: a.icone ?? "fa-newspaper",
          image: a.image ?? "",
          vedette: a.vedette,
          statut: a.statut ?? "PUBLIE",
          etiquettes: (a.etiquettes ?? []).join(", "),
        })
      )
      .catch(() => setErreur("Impossible de charger cet article."))
      .finally(() => setChargement(false));
  }, [id]);

  function maj<K extends keyof ArticleForm>(cle: K, valeur: ArticleForm[K]) {
    setForm((f) => ({ ...f, [cle]: valeur }));
  }

  async function couvertureChoisie(e: React.ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;
    setEnvoiCouverture(true);
    try {
      const url = await televerserImage(fichier);
      maj("image", url);
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Envoi impossible.");
    } finally {
      setEnvoiCouverture(false);
      if (champCouverture.current) champCouverture.current.value = "";
    }
  }

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    if (!form.contenu.trim() || form.contenu.trim() === "<br>") {
      setErreur("Le contenu de l'article est obligatoire.");
      return;
    }
    setEnvoi(true);
    setErreur("");
    try {
      if (id) {
        await modifierArticle(id, form);
      } else {
        await creerArticle(form);
      }
      router.push("/admin");
    } catch {
      setErreur("L'enregistrement a échoué. Vérifiez les champs obligatoires.");
      setEnvoi(false);
    }
  }

  if (chargement) {
    return (
      <main className="admin-page">
        <div className="conteneur">Chargement de l&apos;article…</div>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <div className="conteneur admin-form-conteneur">
        <h1>{id ? "Modifier l'article" : "Nouvel article"}</h1>

        <form className="formulaire admin-form" onSubmit={soumettre}>
          <div>
            <label htmlFor="titre">Titre *</label>
            <input
              id="titre"
              type="text"
              required
              value={form.titre}
              onChange={(e) => maj("titre", e.target.value)}
            />
          </div>

          <div className="admin-form-ligne">
            <div>
              <label htmlFor="rubrique">Rubrique *</label>
              <select
                id="rubrique"
                value={form.rubrique}
                onChange={(e) => maj("rubrique", e.target.value)}
              >
                {RUBRIQUES_STATIQUES.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.libelle}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="auteur">Auteur</label>
              <input
                id="auteur"
                type="text"
                value={form.auteur}
                onChange={(e) => maj("auteur", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="slug">
              Identifiant d&apos;URL (laisser vide pour générer depuis le titre)
            </label>
            <input
              id="slug"
              type="text"
              placeholder="ex. mon-nouvel-article"
              value={form.slug}
              onChange={(e) => maj("slug", e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="chapo">Chapô (résumé d&apos;accroche)</label>
            <textarea
              id="chapo"
              rows={2}
              value={form.chapo}
              onChange={(e) => maj("chapo", e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="etiquettes">
              Étiquettes (séparées par des virgules)
            </label>
            <input
              id="etiquettes"
              type="text"
              placeholder="ex. Économie, Finance, Afrique"
              value={form.etiquettes}
              onChange={(e) => maj("etiquettes", e.target.value)}
            />
          </div>

          <div>
            <label>Contenu de l&apos;article *</label>
            <EditeurRiche
              value={form.contenu}
              onChange={(html) => maj("contenu", html)}
            />
          </div>

          <div className="admin-form-ligne">
            <div>
              <label htmlFor="image">Image de couverture</label>
              <div className="champ-avec-upload">
                <input
                  id="image"
                  type="text"
                  placeholder="/images/… ou téléversez"
                  value={form.image}
                  onChange={(e) => maj("image", e.target.value)}
                />
                <button
                  type="button"
                  className="btn-upload"
                  onClick={() => champCouverture.current?.click()}
                  disabled={envoiCouverture}
                >
                  {envoiCouverture ? "Envoi…" : "Téléverser"}
                </button>
                <input
                  ref={champCouverture}
                  type="file"
                  accept="image/*"
                  onChange={couvertureChoisie}
                  style={{ display: "none" }}
                />
              </div>
            </div>
            <div>
              <label htmlFor="icone">Icône (si pas d&apos;image)</label>
              <input
                id="icone"
                type="text"
                list="icones"
                value={form.icone}
                onChange={(e) => maj("icone", e.target.value)}
              />
              <datalist id="icones">
                {ICONES_SUGGEREES.map((i) => (
                  <option key={i} value={i} />
                ))}
              </datalist>
            </div>
          </div>

          {form.image && (
            <div className="admin-apercu">
              <span>Aperçu de l&apos;image :</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={form.image} alt="Aperçu" />
            </div>
          )}

          <div>
            <label>Statut de publication</label>
            <div className="statut-options">
              <label className={`statut-choix${form.statut === "PUBLIE" ? " actif" : ""}`}>
                <input
                  type="radio"
                  name="statut"
                  checked={form.statut === "PUBLIE"}
                  onChange={() => maj("statut", "PUBLIE")}
                />
                <i className="fas fa-circle-check"></i> Publié
              </label>
              <label className={`statut-choix${form.statut === "BROUILLON" ? " actif" : ""}`}>
                <input
                  type="radio"
                  name="statut"
                  checked={form.statut === "BROUILLON"}
                  onChange={() => maj("statut", "BROUILLON")}
                />
                <i className="fas fa-pen-nib"></i> Brouillon
              </label>
            </div>
          </div>

          <label className="admin-checkbox">
            <input
              type="checkbox"
              checked={form.vedette}
              onChange={(e) => maj("vedette", e.target.checked)}
            />
            Mettre à la une (grande une de la page d&apos;accueil)
          </label>

          {erreur && <p className="admin-erreur">{erreur}</p>}

          <div className="admin-form-boutons">
            <button type="submit" className="bouton-principal" disabled={envoi}>
              {envoi ? "Enregistrement…" : id ? "Enregistrer les modifications" : "Publier l'article"}
            </button>
            <button
              type="button"
              className="admin-btn-annuler"
              onClick={() => router.push("/admin")}
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
