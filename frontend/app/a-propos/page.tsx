import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "AFRIVOX est un média d'information indépendant dédié à l'actualité de l'Afrique et du monde.",
  alternates: { canonical: "/a-propos" },
};

export default function APropos() {
  return (
    <main className="page-statique">
      <h1>À propos d&apos;AFRIVOX</h1>
      <p className="sous-titre">
        Une information libre, rigoureuse et ancrée dans le réel.
      </p>

      <h2>Notre mission</h2>
      <p>
        AFRIVOX est un média d&apos;information indépendant qui couvre
        l&apos;actualité de l&apos;Afrique et du monde. Notre ambition&nbsp;:
        offrir un regard exigeant sur les grands enjeux du continent —
        politique, économie, société, sport, culture et technologie — tout en
        restant connecté à l&apos;actualité internationale.
      </p>

      <h2>Notre ligne éditoriale</h2>
      <p>
        Nous croyons à une information vérifiée, contextualisée et accessible.
        Chaque article est pensé pour éclairer, jamais pour simplifier à
        l&apos;excès. Nous privilégions la profondeur d&apos;analyse à la course
        au sensationnel.
      </p>

      <h2>Nos valeurs</h2>
      <ul>
        <li>
          <strong>Indépendance</strong>&nbsp;: notre ligne éditoriale ne dépend
          d&apos;aucun intérêt particulier.
        </li>
        <li>
          <strong>Rigueur</strong>&nbsp;: nous vérifions nos sources et
          distinguons les faits des opinions.
        </li>
        <li>
          <strong>Pluralité</strong>&nbsp;: nous donnons la parole à la
          diversité des points de vue.
        </li>
        <li>
          <strong>Proximité</strong>&nbsp;: nous couvrons le continent depuis le
          continent.
        </li>
      </ul>

      <h2>La rédaction</h2>
      <p>
        AFRIVOX réunit une équipe de journalistes et de contributeurs répartis
        sur plusieurs pays. Vous souhaitez rejoindre l&apos;aventure ou proposer
        un sujet&nbsp;? Écrivez-nous via notre page{" "}
        <a href="/contact">contact</a>.
      </p>
    </main>
  );
}
