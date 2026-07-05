import type { Metadata } from "next";
import { RUBRIQUES_STATIQUES } from "@/lib/api";
import type { ArticleResume } from "@/lib/types";
import CarteArticle from "@/components/CarteArticle";

export const metadata: Metadata = {
  title: "Recherche",
  robots: { index: false, follow: true },
};

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

async function rechercher(q: string): Promise<ArticleResume[]> {
  try {
    const r = await fetch(`${BASE}/recherche?q=${encodeURIComponent(q)}`, {
      cache: "no-store",
    });
    if (!r.ok) return [];
    return (await r.json()) as ArticleResume[];
  } catch {
    return [];
  }
}

export default async function PageRecherche({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const requete = (q ?? "").trim();
  const resultats = requete ? await rechercher(requete) : [];

  return (
    <main>
      <div className="entete-rubrique">
        <div className="conteneur">
          <h1>
            <i className="fas fa-magnifying-glass"></i> Recherche
          </h1>
          {requete && (
            <p>
              Résultats pour «&nbsp;{requete}&nbsp;» — {resultats.length}{" "}
              article{resultats.length > 1 ? "s" : ""}.
            </p>
          )}
        </div>
      </div>

      <div className="conteneur resultats-recherche">
        {!requete && (
          <p className="aucun-resultat">
            Saisissez un mot-clé dans la barre de recherche pour trouver un
            article.
          </p>
        )}

        {requete && resultats.length === 0 && (
          <p className="aucun-resultat">
            Aucun article ne correspond à votre recherche. Essayez avec
            d&apos;autres mots-clés ou parcourez nos rubriques&nbsp;:{" "}
            {RUBRIQUES_STATIQUES.map((r) => r.libelle).join(", ")}.
          </p>
        )}

        {resultats.length > 0 && (
          <div className="grille-3">
            {resultats.map((a) => (
              <CarteArticle key={a.id} article={a} avecChapo />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
