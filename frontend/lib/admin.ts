// Client d'administration : appelle l'API Java avec le jeton admin.
// Le jeton est saisi à la connexion et conservé dans le navigateur.

import type { ArticleDetail, ArticleResume, Rubrique } from "./types";

export interface RubriqueStat {
  rubrique: Rubrique;
  nombreArticles: number;
  nombreVues: number;
}
export interface TopArticle {
  titre: string;
  slug: string;
  rubrique: string;
  nombreVues: number;
}
export interface Stats {
  totalArticles: number;
  totalVues: number;
  totalCollaborateurs: number;
  totalVedettes: number;
  totalAbonnes: number;
  totalCommentaires: number;
  parRubrique: RubriqueStat[];
  topArticles: TopArticle[];
}

export interface Abonne {
  id: number;
  courriel: string;
  dateInscription: string;
  actif: boolean;
}

export interface Collaborateur {
  id: number;
  nom: string;
  role: string;
  bio: string;
  courriel: string;
  rubrique: string;
  actif: boolean;
  nombreArticles: number;
}
export interface CollaborateurForm {
  nom: string;
  role: string;
  bio: string;
  courriel: string;
  rubrique: string;
  actif: boolean;
}

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";
const CLE_JETON = "afrivox_admin_token";

export interface ArticleForm {
  slug?: string;
  titre: string;
  chapo: string;
  contenu: string;
  rubrique: string;
  auteur: string;
  icone: string;
  image: string;
  vedette: boolean;
  statut: string;
  etiquettes: string;
}

export interface CommentaireAdmin {
  id: number;
  slugArticle: string;
  titreArticle: string;
  auteur: string;
  contenu: string;
  dateCreation: string;
  approuve: boolean;
}

export function getJeton(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(CLE_JETON) ?? "";
}

export function setJeton(jeton: string): void {
  window.localStorage.setItem(CLE_JETON, jeton);
}

export function effacerJeton(): void {
  window.localStorage.removeItem(CLE_JETON);
}

function entetes(): HeadersInit {
  return {
    "Content-Type": "application/json",
    "X-Admin-Token": getJeton(),
  };
}

/** Vérifie que le jeton est valide auprès du backend. */
export async function verifierJeton(jeton: string): Promise<boolean> {
  try {
    const r = await fetch(`${BASE}/admin/session`, {
      headers: { "X-Admin-Token": jeton },
    });
    return r.ok;
  } catch {
    return false;
  }
}

export async function listerArticles(): Promise<ArticleResume[]> {
  const r = await fetch(`${BASE}/admin/articles`, { headers: entetes() });
  if (!r.ok) throw new Error("Impossible de charger les articles.");
  return r.json();
}

export async function chargerArticle(id: number): Promise<ArticleDetail> {
  const r = await fetch(`${BASE}/admin/articles/${id}`, { headers: entetes() });
  if (!r.ok) throw new Error("Article introuvable.");
  return r.json();
}

export async function creerArticle(form: ArticleForm): Promise<ArticleDetail> {
  const r = await fetch(`${BASE}/admin/articles`, {
    method: "POST",
    headers: entetes(),
    body: JSON.stringify(form),
  });
  if (!r.ok) throw new Error("La création a échoué.");
  return r.json();
}

export async function modifierArticle(
  id: number,
  form: ArticleForm
): Promise<ArticleDetail> {
  const r = await fetch(`${BASE}/admin/articles/${id}`, {
    method: "PUT",
    headers: entetes(),
    body: JSON.stringify(form),
  });
  if (!r.ok) throw new Error("La modification a échoué.");
  return r.json();
}

export async function supprimerArticle(id: number): Promise<void> {
  const r = await fetch(`${BASE}/admin/articles/${id}`, {
    method: "DELETE",
    headers: entetes(),
  });
  if (!r.ok) throw new Error("La suppression a échoué.");
}

// ---------- Statistiques ----------
export async function getStats(): Promise<Stats> {
  const r = await fetch(`${BASE}/admin/stats`, { headers: entetes() });
  if (!r.ok) throw new Error("Impossible de charger les statistiques.");
  return r.json();
}

// ---------- Collaborateurs ----------
export async function listerCollaborateurs(): Promise<Collaborateur[]> {
  const r = await fetch(`${BASE}/admin/collaborateurs`, { headers: entetes() });
  if (!r.ok) throw new Error("Impossible de charger les collaborateurs.");
  return r.json();
}

export async function creerCollaborateur(
  form: CollaborateurForm
): Promise<Collaborateur> {
  const r = await fetch(`${BASE}/admin/collaborateurs`, {
    method: "POST",
    headers: entetes(),
    body: JSON.stringify(form),
  });
  if (!r.ok) throw new Error("La création a échoué.");
  return r.json();
}

export async function modifierCollaborateur(
  id: number,
  form: CollaborateurForm
): Promise<Collaborateur> {
  const r = await fetch(`${BASE}/admin/collaborateurs/${id}`, {
    method: "PUT",
    headers: entetes(),
    body: JSON.stringify(form),
  });
  if (!r.ok) throw new Error("La modification a échoué.");
  return r.json();
}

export async function supprimerCollaborateur(id: number): Promise<void> {
  const r = await fetch(`${BASE}/admin/collaborateurs/${id}`, {
    method: "DELETE",
    headers: entetes(),
  });
  if (!r.ok) throw new Error("La suppression a échoué.");
}

// ---------- Abonnés (newsletter) ----------
export async function listerAbonnes(): Promise<Abonne[]> {
  const r = await fetch(`${BASE}/admin/abonnes`, { headers: entetes() });
  if (!r.ok) throw new Error("Impossible de charger les abonnés.");
  return r.json();
}

export async function supprimerAbonne(id: number): Promise<void> {
  const r = await fetch(`${BASE}/admin/abonnes/${id}`, {
    method: "DELETE",
    headers: entetes(),
  });
  if (!r.ok) throw new Error("La suppression a échoué.");
}

// ---------- Commentaires (modération) ----------
export async function listerCommentaires(): Promise<CommentaireAdmin[]> {
  const r = await fetch(`${BASE}/admin/commentaires`, { headers: entetes() });
  if (!r.ok) throw new Error("Impossible de charger les commentaires.");
  return r.json();
}

export async function basculerCommentaire(id: number): Promise<void> {
  const r = await fetch(`${BASE}/admin/commentaires/${id}/approbation`, {
    method: "PUT",
    headers: entetes(),
  });
  if (!r.ok) throw new Error("Action impossible.");
}

export async function supprimerCommentaire(id: number): Promise<void> {
  const r = await fetch(`${BASE}/admin/commentaires/${id}`, {
    method: "DELETE",
    headers: entetes(),
  });
  if (!r.ok) throw new Error("La suppression a échoué.");
}

// ---------- Upload d'image (route interne Next) ----------
export async function televerserImage(fichier: File): Promise<string> {
  const donnees = new FormData();
  donnees.append("fichier", fichier);
  const r = await fetch("/api/upload", {
    method: "POST",
    headers: { "X-Admin-Token": getJeton() },
    body: donnees,
  });
  if (!r.ok) {
    const info = await r.json().catch(() => ({}));
    throw new Error(info.error || "L'envoi de l'image a échoué.");
  }
  const data = await r.json();
  return data.url as string;
}
