import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesParAuteur, getEquipe } from "@/lib/api";
import CarteArticle from "@/components/CarteArticle";

export const revalidate = 120;

function initiales(nom: string): string {
  return nom.split(" ").map((m) => m[0]).join("").slice(0, 2).toUpperCase();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ nom: string }>;
}): Promise<Metadata> {
  const { nom } = await params;
  const auteur = decodeURIComponent(nom);
  return {
    title: auteur,
    description: `Tous les articles de ${auteur} sur AFRIVOX.`,
    alternates: { canonical: `/auteur/${nom}` },
  };
}

export default async function PageAuteur({
  params,
}: {
  params: Promise<{ nom: string }>;
}) {
  const { nom } = await params;
  const auteur = decodeURIComponent(nom);
  const [articles, equipe] = await Promise.all([
    getArticlesParAuteur(auteur),
    getEquipe(),
  ]);
  const membre = equipe.find((m) => m.nom.toLowerCase() === auteur.toLowerCase());

  return (
    <>
      <div className="entete-rubrique entete-auteur">
        <div className="conteneur">
          <div className="fil-ariane">
            <Link href="/">Accueil</Link> &rsaquo;{" "}
            <Link href="/equipe">Équipe</Link> &rsaquo; {auteur}
          </div>
          <div className="auteur-tete">
            <div className="auteur-avatar-grand">{initiales(auteur)}</div>
            <div>
              <h1>{auteur}</h1>
              {membre?.role && <p className="auteur-role">{membre.role}</p>}
              {membre?.bio && <p className="auteur-bio">{membre.bio}</p>}
            </div>
          </div>
        </div>
      </div>

      <main className="conteneur" style={{ padding: "36px 22px" }}>
        <div className="titre-section">
          <h2>Ses articles ({articles.length})</h2>
        </div>
        {articles.length === 0 ? (
          <p className="aucun-resultat">Aucun article publié pour le moment.</p>
        ) : (
          <div className="grille-3">
            {articles.map((a) => (
              <CarteArticle key={a.id} article={a} avecChapo />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
