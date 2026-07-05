import type {
  AccueilPayload,
  ArticleDetail,
  ArticleResume,
  Rubrique,
} from "./types";
import demo from "./donnees-demo.json";

// URL de base de l'API Java. Configurable via la variable d'environnement
// NEXT_PUBLIC_API_URL (ex. https://api.afrivox.com/api en production).
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

// Revalidation ISR : les pages sont régénérées au maximum toutes les 60 s.
const OPTIONS: RequestInit & { next?: { revalidate?: number } } = {
  next: { revalidate: 60 },
};

// ---------------------------------------------------------------------------
// Données de démonstration figées (utilisées en repli si le backend Java
// n'est pas joignable, par exemple sur un hébergement statique comme Vercel).
// ---------------------------------------------------------------------------
const DEMO_ARTICLES = demo.articles as unknown as ArticleDetail[];
const DEMO_EQUIPE = demo.equipe as unknown as Membre[];
const DEMO_COMMENTAIRES = demo.commentaires as unknown as Record<string, Commentaire[]>;

function trierRecents(liste: ArticleDetail[]): ArticleDetail[] {
  return [...liste].sort(
    (a, b) =>
      new Date(b.datePublication).getTime() - new Date(a.datePublication).getTime()
  );
}

async function recuperer<T>(chemin: string, repli: T): Promise<T> {
  try {
    const reponse = await fetch(`${BASE}${chemin}`, OPTIONS);
    if (!reponse.ok) return repli;
    return (await reponse.json()) as T;
  } catch {
    return repli;
  }
}

// Essaie le backend ; si la réponse est vide, bascule sur le repli fourni.
async function recupererOuRepli<T>(chemin: string, repli: () => T): Promise<T> {
  try {
    const reponse = await fetch(`${BASE}${chemin}`, OPTIONS);
    if (!reponse.ok) return repli();
    const data = (await reponse.json()) as T;
    if (Array.isArray(data) && data.length === 0) return repli();
    return data;
  } catch {
    return repli();
  }
}

export async function getAccueil(): Promise<AccueilPayload> {
  const accueilDemo = (): AccueilPayload => {
    const recents = trierRecents(DEMO_ARTICLES);
    return {
      vedettes: recents.filter((a) => a.vedette),
      plusLus: [...DEMO_ARTICLES].sort((a, b) => b.nombreVues - a.nombreVues).slice(0, 6),
      recents: recents.slice(0, 12),
    };
  };
  try {
    const reponse = await fetch(`${BASE}/accueil`, OPTIONS);
    if (!reponse.ok) return accueilDemo();
    const data = (await reponse.json()) as AccueilPayload;
    if (!data.recents || data.recents.length === 0) return accueilDemo();
    return data;
  } catch {
    return accueilDemo();
  }
}

export function getRubriques(): Promise<Rubrique[]> {
  return recuperer<Rubrique[]>("/rubriques", RUBRIQUES_STATIQUES);
}

export function getArticlesParRubrique(slug: string): Promise<ArticleResume[]> {
  return recupererOuRepli<ArticleResume[]>(
    `/rubriques/${slug}/articles?taille=24`,
    () => trierRecents(DEMO_ARTICLES.filter((a) => a.rubrique.slug === slug))
  );
}

export async function getArticle(slug: string): Promise<ArticleDetail | null> {
  try {
    const reponse = await fetch(`${BASE}/articles/${slug}`, OPTIONS);
    if (!reponse.ok) throw new Error("non trouvé");
    return (await reponse.json()) as ArticleDetail;
  } catch {
    return DEMO_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
}

export function getRecents(): Promise<ArticleResume[]> {
  return recupererOuRepli<ArticleResume[]>("/articles?taille=24", () =>
    trierRecents(DEMO_ARTICLES).slice(0, 24)
  );
}

export function getSimilaires(slug: string): Promise<ArticleResume[]> {
  return recupererOuRepli<ArticleResume[]>(`/articles/${slug}/similaires`, () => {
    const courant = DEMO_ARTICLES.find((a) => a.slug === slug);
    if (!courant) return [];
    return DEMO_ARTICLES.filter(
      (a) => a.rubrique.slug === courant.rubrique.slug && a.slug !== slug
    ).slice(0, 3);
  });
}

export function getArticlesParEtiquette(tag: string): Promise<ArticleResume[]> {
  const cible = tag.trim().toLowerCase();
  return recupererOuRepli<ArticleResume[]>(
    `/etiquettes/${encodeURIComponent(tag)}/articles`,
    () =>
      DEMO_ARTICLES.filter((a) =>
        (a.etiquettes ?? []).some((e) => e.toLowerCase() === cible)
      )
  );
}

export function getArticlesParAuteur(nom: string): Promise<ArticleResume[]> {
  const cible = nom.trim().toLowerCase();
  return recupererOuRepli<ArticleResume[]>(
    `/auteurs/${encodeURIComponent(nom)}/articles`,
    () => DEMO_ARTICLES.filter((a) => (a.auteur ?? "").toLowerCase() === cible)
  );
}

export async function aimerArticle(slug: string): Promise<number | null> {
  try {
    const r = await fetch(`${BASE}/articles/${slug}/like`, { method: "POST" });
    if (!r.ok) return null;
    const data = await r.json();
    return data.likes as number;
  } catch {
    return null; // le bouton conserve son incrément optimiste
  }
}

export interface Commentaire {
  id: number;
  auteur: string;
  contenu: string;
  dateCreation: string;
}

export function getCommentaires(slug: string): Promise<Commentaire[]> {
  return recupererOuRepli<Commentaire[]>(
    `/articles/${slug}/commentaires`,
    () => DEMO_COMMENTAIRES[slug] ?? []
  );
}

export async function posterCommentaire(
  slug: string,
  auteur: string,
  contenu: string
): Promise<{ ok: boolean; commentaire?: Commentaire; message: string }> {
  try {
    const r = await fetch(`${BASE}/articles/${slug}/commentaires`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ auteur, contenu }),
    });
    if (!r.ok) throw new Error("échec");
    const commentaire = (await r.json()) as Commentaire;
    return { ok: true, commentaire, message: "Merci ! Votre commentaire a été publié." };
  } catch {
    // Repli (démo sans backend) : affichage optimiste, non persisté.
    return {
      ok: true,
      commentaire: { id: Date.now(), auteur, contenu, dateCreation: new Date().toISOString() },
      message: "Merci ! Votre commentaire a été enregistré.",
    };
  }
}

export interface Membre {
  id: number;
  nom: string;
  role: string;
  bio: string;
  courriel: string;
  rubrique: string;
  nombreArticles: number;
}

export function getEquipe(): Promise<Membre[]> {
  return recupererOuRepli<Membre[]>("/equipe", () => DEMO_EQUIPE);
}

export async function inscrireNewsletter(
  courriel: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const r = await fetch(`${BASE}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courriel }),
    });
    if (!r.ok) return { ok: false, message: "Adresse e-mail invalide." };
    const data = await r.json();
    return { ok: true, message: data.message };
  } catch {
    return { ok: true, message: "Merci ! Votre inscription a bien été prise en compte." };
  }
}

// Liste statique des rubriques, utile pour la navigation même sans backend.
export const RUBRIQUES_STATIQUES: Rubrique[] = [
  { code: "AFRIQUE", libelle: "Afrique", slug: "afrique", couleur: "#e8590c" },
  { code: "MONDE", libelle: "Monde", slug: "monde", couleur: "#1c7ed6" },
  { code: "ECONOMIE", libelle: "Économie", slug: "economie", couleur: "#2b8a3e" },
  { code: "SPORT", libelle: "Sport", slug: "sport", couleur: "#e03131" },
  { code: "CULTURE", libelle: "Culture", slug: "culture", couleur: "#9c36b5" },
  { code: "TECH", libelle: "Tech", slug: "tech", couleur: "#0c8599" },
];
