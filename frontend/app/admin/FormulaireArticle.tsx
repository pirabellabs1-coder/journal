"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { RUBRIQUES_STATIQUES } from "@/lib/api";
import {
  chargerArticle,
  creerArticle,
  modifierArticle,
  type ArticleForm,
} from "@/lib/admin";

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
};

export default function FormulaireArticle({ id }: { id?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<ArticleForm>(VIDE);
  const [chargement, setChargement] = useState(Boolean(id));
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");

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
        })
      )
      .catch(() => setErreur("Impossible de charger cet article."))
      .finally(() => setChargement(false));
  }, [id]);

  function maj<K extends keyof ArticleForm>(cle: K, valeur: ArticleForm[K]) {
    setForm((f) => ({ ...f, [cle]: valeur }));
  }

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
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
            <label htmlFor="contenu">
              Contenu * — HTML accepté (&lt;p&gt;, &lt;h2&gt;, &lt;blockquote&gt;, &lt;ul&gt;&lt;li&gt;)
            </label>
            <textarea
              id="contenu"
              rows={14}
              required
              value={form.contenu}
              onChange={(e) => maj("contenu", e.target.value)}
              style={{ fontFamily: "monospace", fontSize: "0.9rem" }}
            />
          </div>

          <div className="admin-form-ligne">
            <div>
              <label htmlFor="image">Image (URL ou /images/mon-image.webp)</label>
              <input
                id="image"
                type="text"
                placeholder="/images/mon-image.webp"
                value={form.image}
                onChange={(e) => maj("image", e.target.value)}
              />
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
