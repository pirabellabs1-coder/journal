import Link from "next/link";
import type { ArticleResume } from "@/lib/types";

// Associe le slug de rubrique à la classe CSS de la vignette.
function classeVignette(slug: string): string {
  return `v-${slug}`;
}

// Affiche une date au format « il y a 2 heures », « hier », etc.
export function dateRelative(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  const maintenant = Date.now();
  const diffMin = Math.round((maintenant - date.getTime()) / 60000);
  if (diffMin < 1) return "À l'instant";
  if (diffMin < 60) return `Il y a ${diffMin} min`;
  const diffH = Math.round(diffMin / 60);
  if (diffH < 24) return `Il y a ${diffH} h`;
  const diffJ = Math.round(diffH / 24);
  if (diffJ === 1) return "Hier";
  if (diffJ < 7) return `Il y a ${diffJ} jours`;
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type Mode = "vertical" | "horizontal" | "hero";

interface Props {
  article: ArticleResume;
  mode?: Mode;
  avecChapo?: boolean;
}

function Meta({ article, clair }: { article: ArticleResume; clair?: boolean }) {
  return (
    <div className={`carte-meta${clair ? " meta-clair" : ""}`}>
      <span>
        <i className="far fa-clock"></i>
        {dateRelative(article.datePublication)}
      </span>
      {article.auteur && (
        <span>
          <i className="far fa-user"></i>
          {article.auteur}
        </span>
      )}
    </div>
  );
}

export default function CarteArticle({
  article,
  mode = "vertical",
  avecChapo,
}: Props) {
  const icone = `fas ${article.icone || "fa-newspaper"}`;
  const vignette = classeVignette(article.rubrique.slug);

  const Visuel = () =>
    article.image ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={article.image} alt={article.titre} loading="lazy" />
    ) : (
      <i className={icone} aria-hidden="true"></i>
    );

  // Grande une : titre en surimpression sur le visuel.
  if (mode === "hero") {
    return (
      <article className="carte carte-hero">
        <Link href={`/article/${article.slug}`}>
          <div className={`hero-media ${vignette}`}>
            {article.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="hero-img" src={article.image} alt="" />
            ) : (
              <i className={icone} aria-hidden="true"></i>
            )}
            <div className="hero-overlay">
              <span className="kicker kicker-clair">
                {article.rubrique.libelle}
              </span>
              <h2>{article.titre}</h2>
              {avecChapo && article.chapo && (
                <p className="hero-chapo">{article.chapo}</p>
              )}
              <Meta article={article} clair />
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // Carte horizontale : vignette à gauche, texte à droite (listes, colonnes).
  if (mode === "horizontal") {
    return (
      <article className="carte carte-h">
        <Link href={`/article/${article.slug}`}>
          <div className={`vignette vignette-h ${vignette}`}>
            <Visuel />
          </div>
          <div className="carte-corps">
            <span className="kicker">{article.rubrique.libelle}</span>
            <h3>{article.titre}</h3>
            <Meta article={article} />
          </div>
        </Link>
      </article>
    );
  }

  // Carte verticale classique.
  return (
    <article className="carte">
      <Link href={`/article/${article.slug}`}>
        <div className={`vignette ${vignette}`}>
          <Visuel />
        </div>
        <div className="carte-corps">
          <span className="kicker">{article.rubrique.libelle}</span>
          <h3>{article.titre}</h3>
          {avecChapo && article.chapo && <p>{article.chapo}</p>}
          <Meta article={article} />
        </div>
      </Link>
    </article>
  );
}
