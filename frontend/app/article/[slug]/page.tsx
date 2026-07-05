import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getSimilaires } from "@/lib/api";
import CarteArticle from "@/components/CarteArticle";
import EmplacementPub from "@/components/EmplacementPub";
import Infolettre from "@/components/Infolettre";
import BarreProgression from "@/components/BarreProgression";
import BoutonLike from "@/components/BoutonLike";
import Commentaires from "./Commentaires";

export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.titre,
    description: article.chapo,
    alternates: { canonical: `/article/${slug}` },
    openGraph: {
      type: "article",
      title: article.titre,
      description: article.chapo,
      url: `${SITE_URL}/article/${slug}`,
      publishedTime: article.datePublication,
      authors: [article.auteur],
      section: article.rubrique.libelle,
    },
  };
}

function initiales(nom: string): string {
  return nom
    .split(" ")
    .map((mot) => mot[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function PageArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const dateLisible = new Date(article.datePublication).toLocaleDateString(
    "fr-FR",
    { day: "numeric", month: "long", year: "numeric" }
  );

  // Temps de lecture estimé (~200 mots/minute) à partir du texte sans balises.
  const nombreMots = article.contenu.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const tempsLecture = Math.max(1, Math.round(nombreMots / 200));

  const similaires = await getSimilaires(slug);

  // Données structurées Schema.org pour le référencement (Google Actualités, etc.).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.titre,
    description: article.chapo,
    datePublished: article.datePublication,
    articleSection: article.rubrique.libelle,
    author: { "@type": "Organization", name: article.auteur },
    publisher: { "@type": "Organization", name: "AFRIVOX" },
    mainEntityOfPage: `${SITE_URL}/article/${slug}`,
  };

  const partageUrl = encodeURIComponent(`${SITE_URL}/article/${slug}`);
  const partageTitre = encodeURIComponent(article.titre);

  return (
    <main>
      <BarreProgression />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <EmplacementPub variante="pub-banniere" slot="1111111111" />

      <div className="conteneur">
        <div className="avec-laterale">
          <article className="corps-article">
            <div className="fil-ariane">
              <Link href="/">Accueil</Link> &rsaquo;{" "}
              <Link href={`/rubrique/${article.rubrique.slug}`}>
                {article.rubrique.libelle}
              </Link>
            </div>

            <span className="kicker">{article.rubrique.libelle}</span>

            <h1>{article.titre}</h1>
            <p className="chapo">{article.chapo}</p>

            <div className="meta-article">
              <span>
                <i className="far fa-user"></i>
                {article.auteur}
              </span>
              <span>
                <i className="far fa-calendar"></i>
                {dateLisible}
              </span>
              <span>
                <i className="far fa-clock"></i>
                {tempsLecture} min de lecture
              </span>
              <span>
                <i className="far fa-eye"></i>
                {article.nombreVues.toLocaleString("fr-FR")} vues
              </span>
              <div className="partage">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${partageUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Partager sur Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${partageUrl}&text=${partageTitre}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Partager sur X"
                >
                  <i className="fab fa-x-twitter"></i>
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=${partageTitre}%20${partageUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Partager sur WhatsApp"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>

            <div className={`illustration-article v-${article.rubrique.slug}`}>
              {article.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={article.image} alt={article.titre} />
              ) : (
                <i className={`fas ${article.icone || "fa-newspaper"}`}></i>
              )}
            </div>
            <p className="legende">
              Illustration — {article.rubrique.libelle} · AFRIVOX
            </p>

            <div
              className="texte-article"
              dangerouslySetInnerHTML={{ __html: article.contenu }}
            />

            {article.etiquettes.length > 0 && (
              <div className="etiquettes-article">
                {article.etiquettes.map((tag) => (
                  <Link
                    key={tag}
                    href={`/etiquette/${encodeURIComponent(tag)}`}
                    className="etiquette-pastille"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            <div className="article-reactions">
              <BoutonLike slug={slug} likesInitial={article.likes} />
              <span className="reactions-info">
                Cet article vous a plu&nbsp;? Partagez-le ou laissez un commentaire.
              </span>
            </div>

            <EmplacementPub variante="pub-article" slot="2222222222" />

            <div className="encart-auteur">
              <div className="avatar-auteur">{initiales(article.auteur)}</div>
              <div>
                <Link href={`/auteur/${encodeURIComponent(article.auteur)}`} className="lien-auteur">
                  <strong>{article.auteur}</strong>
                </Link>
                <span>
                  Suit l&apos;actualité « {article.rubrique.libelle} » pour
                  AFRIVOX.{" "}
                  <Link href={`/auteur/${encodeURIComponent(article.auteur)}`} className="voir-articles-auteur">
                    Voir tous ses articles →
                  </Link>
                </span>
              </div>
            </div>

            {similaires.length > 0 && (
              <section className="section-similaires">
                <div className="titre-section">
                  <h2>À lire aussi</h2>
                </div>
                <div className="grille-3">
                  {similaires.map((a) => (
                    <CarteArticle key={a.id} article={a} />
                  ))}
                </div>
              </section>
            )}

            <Commentaires slug={slug} />
          </article>

          <aside className="laterale">
            <EmplacementPub variante="pub-carre" slot="3333333333" />
            <Infolettre />
          </aside>
        </div>
      </div>
    </main>
  );
}
