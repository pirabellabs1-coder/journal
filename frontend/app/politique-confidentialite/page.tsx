import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et de gestion des cookies du média AFRIVOX, incluant l'usage de Google AdSense.",
  alternates: { canonical: "/politique-confidentialite" },
};

export default function PolitiqueConfidentialite() {
  return (
    <main className="page-statique">
      <h1>Politique de confidentialité</h1>
      <p className="sous-titre">Dernière mise à jour&nbsp;: janvier 2026.</p>

      <p>
        La présente politique décrit la manière dont AFRIVOX collecte, utilise et
        protège les données personnelles de ses visiteurs, ainsi que
        l&apos;usage des cookies sur le site.
      </p>

      <h2>Données collectées</h2>
      <p>
        Nous collectons uniquement les données que vous nous transmettez
        volontairement (par exemple lors d&apos;une inscription à la lettre
        d&apos;information ou d&apos;un message via le formulaire de contact),
        ainsi que des données de navigation anonymisées à des fins statistiques.
      </p>

      <h2>Cookies</h2>
      <p>
        Le site utilise des cookies pour améliorer votre expérience, mesurer
        l&apos;audience et diffuser des publicités adaptées. Vous pouvez à tout
        moment configurer votre navigateur pour refuser les cookies.
      </p>

      <h2>Publicité et Google AdSense</h2>
      <p>
        Ce site utilise Google AdSense, un service de régie publicitaire fourni
        par Google. Google et ses partenaires utilisent des cookies pour
        diffuser des annonces en fonction des visites de l&apos;internaute sur ce
        site et sur d&apos;autres sites.
      </p>
      <ul>
        <li>
          Les fournisseurs tiers, y compris Google, utilisent des cookies pour
          diffuser des annonces basées sur les visites antérieures de
          l&apos;utilisateur.
        </li>
        <li>
          Le cookie publicitaire de Google (cookie DoubleClick) permet à Google
          et à ses partenaires de diffuser des annonces pertinentes.
        </li>
        <li>
          Vous pouvez désactiver la publicité personnalisée en vous rendant dans
          les{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            paramètres des annonces Google
          </a>
          .
        </li>
      </ul>

      <h2>Vos droits</h2>
      <p>
        Conformément à la réglementation applicable en matière de protection des
        données, vous disposez d&apos;un droit d&apos;accès, de rectification et
        de suppression des données vous concernant. Pour exercer ces droits,
        contactez-nous à l&apos;adresse{" "}
        <a href="mailto:redaction@afrivox.com">redaction@afrivox.com</a>.
      </p>

      <p>
        <em>
          Ce modèle est fourni à titre indicatif et doit être adapté à votre
          situation et à la législation applicable dans votre pays avant mise en
          ligne.
        </em>
      </p>
    </main>
  );
}
