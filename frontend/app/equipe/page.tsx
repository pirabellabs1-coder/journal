import type { Metadata } from "next";
import Link from "next/link";
import { getEquipe, RUBRIQUES_STATIQUES } from "@/lib/api";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Notre équipe",
  description:
    "Découvrez la rédaction d'AFRIVOX : les journalistes qui font vivre l'actualité de l'Afrique et du monde.",
  alternates: { canonical: "/equipe" },
};

function initiales(nom: string): string {
  return nom
    .split(" ")
    .map((m) => m[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function libelleRubrique(slug: string): string {
  return RUBRIQUES_STATIQUES.find((r) => r.slug === slug)?.libelle ?? "";
}

export default async function PageEquipe() {
  const equipe = await getEquipe();

  return (
    <>
      <div className="entete-rubrique">
        <div className="conteneur">
          <div className="fil-ariane">
            <Link href="/">Accueil</Link> &rsaquo; Notre équipe
          </div>
          <h1>Notre équipe</h1>
          <p>
            AFRIVOX est animé par une rédaction passionnée, au plus près de
            l&apos;actualité du continent et du monde.
          </p>
        </div>
      </div>

      <main className="conteneur" style={{ padding: "40px 22px 20px" }}>
        {equipe.length === 0 ? (
          <p className="aucun-resultat">
            L&apos;équipe sera bientôt présentée ici.
          </p>
        ) : (
          <div className="equipe-grille">
            {equipe.map((m) => (
              <article key={m.id} className="equipe-carte">
                <div className="equipe-avatar">{initiales(m.nom)}</div>
                <h2>{m.nom}</h2>
                <span className="equipe-role">{m.role}</span>
                {m.bio && <p className="equipe-bio">{m.bio}</p>}
                <div className="equipe-meta">
                  {m.rubrique && (
                    <Link href={`/rubrique/${m.rubrique}`} className="equipe-rubrique">
                      {libelleRubrique(m.rubrique)}
                    </Link>
                  )}
                  <span>{m.nombreArticles} article{m.nombreArticles > 1 ? "s" : ""}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
