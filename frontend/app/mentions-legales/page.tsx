import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du média AFRIVOX.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <main className="page-statique">
      <h1>Mentions légales</h1>
      <p className="sous-titre">Dernière mise à jour&nbsp;: janvier 2026.</p>

      <h2>Éditeur du site</h2>
      <p>
        Le site AFRIVOX est édité par [Nom de la société ou de l&apos;éditeur],
        [forme juridique] au capital de [montant], immatriculée sous le numéro
        [SIRET / RCCM], dont le siège social est situé à [adresse complète].
      </p>
      <p>
        Directeur de la publication&nbsp;: [Nom du directeur de la publication].
        <br />
        Contact&nbsp;: <a href="mailto:redaction@afrivox.com">redaction@afrivox.com</a>
      </p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par [Nom de l&apos;hébergeur], [adresse de
        l&apos;hébergeur], [téléphone / site web de l&apos;hébergeur].
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L&apos;ensemble des contenus (textes, images, logos, éléments
        graphiques) présents sur le site AFRIVOX est protégé par le droit de la
        propriété intellectuelle. Toute reproduction, représentation ou
        diffusion, totale ou partielle, sans autorisation préalable est
        interdite.
      </p>

      <h2>Responsabilité</h2>
      <p>
        AFRIVOX s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour
        des informations publiées, sans pouvoir en garantir l&apos;exhaustivité.
        La responsabilité de l&apos;éditeur ne saurait être engagée en cas
        d&apos;erreur ou d&apos;omission.
      </p>

      <h2>Liens hypertextes</h2>
      <p>
        Le site peut contenir des liens vers des sites tiers. AFRIVOX
        n&apos;exerce aucun contrôle sur ces sites et décline toute
        responsabilité quant à leur contenu.
      </p>

      <p>
        <em>
          Ce modèle est fourni à titre indicatif. Remplacez les mentions entre
          crochets par vos informations réelles avant toute mise en ligne.
        </em>
      </p>
    </main>
  );
}
