import Link from "next/link";
import { getAccueil } from "@/lib/api";
import { RUBRIQUES_STATIQUES } from "@/lib/api";
import type { ArticleResume } from "@/lib/types";
import CarteArticle from "@/components/CarteArticle";
import BandeauUrgent from "@/components/BandeauUrgent";
import EmplacementPub from "@/components/EmplacementPub";
import Infolettre from "@/components/Infolettre";

export const revalidate = 60;

// Regroupe les articles récents par rubrique pour construire les sections.
function grouperParRubrique(articles: ArticleResume[]) {
  const groupes = new Map<string, ArticleResume[]>();
  for (const a of articles) {
    const cle = a.rubrique.slug;
    if (!groupes.has(cle)) groupes.set(cle, []);
    groupes.get(cle)!.push(a);
  }
  return groupes;
}

export default async function Accueil() {
  const { vedettes, plusLus, recents } = await getAccueil();

  const enAvant = vedettes.length > 0 ? vedettes : recents;
  const principal = enAvant[0];
  // La colonne de droite montre les articles récents (hors une principale).
  const secondaires = recents
    .filter((a) => a.slug !== principal?.slug)
    .slice(0, 4);
  const groupes = grouperParRubrique(recents);

  // Rubriques à afficher en pleine section (avec au moins un article).
  const rubriquesAvecArticles = RUBRIQUES_STATIQUES.filter(
    (r) => (groupes.get(r.slug)?.length ?? 0) > 0
  );

  return (
    <>
      <BandeauUrgent />

      <EmplacementPub variante="pub-banniere" slot="1111111111" />

      <main>
        {/* Grande une */}
        {principal && (
          <section className="section-une">
            <div className="conteneur">
              <div className="grille-une">
                <CarteArticle article={principal} mode="hero" avecChapo />
                <div className="colonne-secondaire">
                  <span className="titre-colonne">Derniers articles</span>
                  {secondaires.map((a) => (
                    <CarteArticle key={a.id} article={a} mode="horizontal" />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <div className="conteneur">
          <div className="avec-laterale">
            <div>
              {rubriquesAvecArticles.map((r, index) => (
                <div key={r.slug}>
                  <section className="section-rubrique">
                    <div className="titre-section">
                      <h2>{r.libelle}</h2>
                      <Link href={`/rubrique/${r.slug}`} className="lien-voir-plus">
                        Voir plus <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
                    <div className="grille-3">
                      {(groupes.get(r.slug) ?? []).slice(0, 3).map((a) => (
                        <CarteArticle key={a.id} article={a} avecChapo />
                      ))}
                    </div>
                  </section>
                  {index === 0 && (
                    <EmplacementPub variante="pub-article" slot="2222222222" />
                  )}
                </div>
              ))}

              {rubriquesAvecArticles.length === 0 && (
                <p className="aucun-resultat" style={{ padding: "40px 0" }}>
                  Aucun article pour le moment. Démarrez le backend Java pour
                  afficher le contenu.
                </p>
              )}
            </div>

            {/* Barre latérale */}
            <aside className="laterale">
              <div className="bloc-lateral">
                <div className="bloc-lateral-titre">
                  <i className="fas fa-fire"></i>Les plus lus
                </div>
                <ul className="liste-plus-lus">
                  {(plusLus.length > 0 ? plusLus : recents)
                    .slice(0, 5)
                    .map((a, i) => (
                      <li key={a.id}>
                        <span className="rang">{i + 1}</span>
                        <Link href={`/article/${a.slug}`}>{a.titre}</Link>
                      </li>
                    ))}
                </ul>
              </div>

              <EmplacementPub variante="pub-carre" slot="3333333333" />

              <Infolettre />
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
