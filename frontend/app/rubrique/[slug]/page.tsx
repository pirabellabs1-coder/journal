import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesParRubrique, RUBRIQUES_STATIQUES } from "@/lib/api";
import CarteArticle from "@/components/CarteArticle";
import EmplacementPub from "@/components/EmplacementPub";

export const revalidate = 60;

// Pré-génère les pages de rubrique connues au build.
export function generateStaticParams() {
  return RUBRIQUES_STATIQUES.map((r) => ({ slug: r.slug }));
}

const DESCRIPTIONS: Record<string, string> = {
  afrique:
    "Toute l'actualité du continent africain : politique, société, développement et grands enjeux.",
  monde:
    "L'actualité internationale : géopolitique, diplomatie et grands équilibres mondiaux.",
  economie:
    "Économie, finance, entreprises et innovation, en Afrique et dans le monde.",
  sport:
    "Football, compétitions et exploits : le sport africain et international.",
  culture:
    "Musique, cinéma, arts et patrimoine : la culture qui rayonne depuis l'Afrique.",
  tech: "Innovation, start-up et numérique : la révolution technologique africaine.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rubrique = RUBRIQUES_STATIQUES.find((r) => r.slug === slug);
  if (!rubrique) return { title: "Rubrique introuvable" };
  return {
    title: rubrique.libelle,
    description: DESCRIPTIONS[slug],
    alternates: { canonical: `/rubrique/${slug}` },
  };
}

export default async function PageRubrique({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rubrique = RUBRIQUES_STATIQUES.find((r) => r.slug === slug);
  if (!rubrique) notFound();

  const articles = await getArticlesParRubrique(slug);

  return (
    <>
      <div className="entete-rubrique">
        <div className="conteneur">
          <div className="fil-ariane">
            <Link href="/">Accueil</Link> &rsaquo; {rubrique.libelle}
          </div>
          <h1>{rubrique.libelle}</h1>
          <p>{DESCRIPTIONS[slug]}</p>
        </div>
      </div>

      <EmplacementPub variante="pub-banniere" slot="1111111111" />

      <main>
        <div className="conteneur">
          {articles.length > 0 ? (
            <section className="section-rubrique">
              <div className="grille-3">
                {articles.map((a) => (
                  <CarteArticle key={a.id} article={a} avecChapo />
                ))}
              </div>
            </section>
          ) : (
            <p className="aucun-resultat">
              Aucun article dans cette rubrique pour le moment.
            </p>
          )}
        </div>
      </main>
    </>
  );
}
