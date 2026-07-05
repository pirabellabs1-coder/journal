import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesParEtiquette } from "@/lib/api";
import CarteArticle from "@/components/CarteArticle";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  const nom = decodeURIComponent(tag);
  return {
    title: `#${nom}`,
    description: `Tous les articles étiquetés « ${nom} » sur AFRIVOX.`,
    alternates: { canonical: `/etiquette/${tag}` },
  };
}

export default async function PageEtiquette({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const nom = decodeURIComponent(tag);
  const articles = await getArticlesParEtiquette(nom);

  return (
    <>
      <div className="entete-rubrique">
        <div className="conteneur">
          <div className="fil-ariane">
            <Link href="/">Accueil</Link> &rsaquo; Étiquette
          </div>
          <h1>
            <i className="fas fa-hashtag"></i>
            {nom}
          </h1>
          <p>
            {articles.length} article{articles.length > 1 ? "s" : ""} sur ce
            thème.
          </p>
        </div>
      </div>

      <main className="conteneur" style={{ padding: "36px 22px" }}>
        {articles.length === 0 ? (
          <p className="aucun-resultat">Aucun article pour cette étiquette.</p>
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
