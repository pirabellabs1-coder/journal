import type {
  AccueilPayload,
  ArticleDetail,
  ArticleResume,
  Rubrique,
} from "./types";

// URL de base de l'API Java. Configurable via la variable d'environnement
// NEXT_PUBLIC_API_URL (ex. https://api.afrivox.com/api en production).
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

// Revalidation ISR : les pages sont régénérées au maximum toutes les 60 s.
const OPTIONS: RequestInit & { next?: { revalidate?: number } } = {
  next: { revalidate: 60 },
};

async function recuperer<T>(chemin: string, repli: T): Promise<T> {
  try {
    const reponse = await fetch(`${BASE}${chemin}`, OPTIONS);
    if (!reponse.ok) {
      return repli;
    }
    return (await reponse.json()) as T;
  } catch {
    // Le backend n'est peut-être pas démarré : on renvoie une valeur de repli
    // pour que le site reste affichable.
    return repli;
  }
}

export function getAccueil(): Promise<AccueilPayload> {
  return recuperer<AccueilPayload>("/accueil", {
    vedettes: [],
    plusLus: [],
    recents: [],
  });
}

export function getRubriques(): Promise<Rubrique[]> {
  return recuperer<Rubrique[]>("/rubriques", []);
}

export function getArticlesParRubrique(slug: string): Promise<ArticleResume[]> {
  return recuperer<ArticleResume[]>(`/rubriques/${slug}/articles?taille=24`, []);
}

export async function getArticle(slug: string): Promise<ArticleDetail | null> {
  try {
    const reponse = await fetch(`${BASE}/articles/${slug}`, OPTIONS);
    if (!reponse.ok) {
      return null;
    }
    return (await reponse.json()) as ArticleDetail;
  } catch {
    return null;
  }
}

export function getRecents(): Promise<ArticleResume[]> {
  return recuperer<ArticleResume[]>("/articles?taille=24", []);
}

export interface Commentaire {
  id: number;
  auteur: string;
  contenu: string;
  dateCreation: string;
}

export function getSimilaires(slug: string): Promise<ArticleResume[]> {
  return recuperer<ArticleResume[]>(`/articles/${slug}/similaires`, []);
}

export function getArticlesParEtiquette(tag: string): Promise<ArticleResume[]> {
  return recuperer<ArticleResume[]>(
    `/etiquettes/${encodeURIComponent(tag)}/articles`,
    []
  );
}

export function getArticlesParAuteur(nom: string): Promise<ArticleResume[]> {
  return recuperer<ArticleResume[]>(
    `/auteurs/${encodeURIComponent(nom)}/articles`,
    []
  );
}

export async function aimerArticle(slug: string): Promise<number | null> {
  try {
    const r = await fetch(`${BASE}/articles/${slug}/like`, { method: "POST" });
    if (!r.ok) return null;
    const data = await r.json();
    return data.likes as number;
  } catch {
    return null;
  }
}

export function getCommentaires(slug: string): Promise<Commentaire[]> {
  return recuperer<Commentaire[]>(`/articles/${slug}/commentaires`, []);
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
    if (!r.ok) return { ok: false, message: "Vérifiez les champs (nom et message)." };
    const commentaire = (await r.json()) as Commentaire;
    return { ok: true, commentaire, message: "Merci ! Votre commentaire a été publié." };
  } catch {
    return { ok: false, message: "Service indisponible. Réessayez plus tard." };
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
  return recuperer<Membre[]>("/equipe", []);
}

// Inscription publique à la lettre d'information.
export async function inscrireNewsletter(
  courriel: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const r = await fetch(`${BASE}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courriel }),
    });
    if (!r.ok) {
      return { ok: false, message: "Adresse e-mail invalide." };
    }
    const data = await r.json();
    return { ok: true, message: data.message };
  } catch {
    return { ok: false, message: "Service indisponible. Réessayez plus tard." };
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
