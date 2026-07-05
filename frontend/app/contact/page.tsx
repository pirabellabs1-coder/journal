import type { Metadata } from "next";
import FormulaireContact from "./FormulaireContact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez la rédaction d'AFRIVOX : questions, suggestions de sujets, partenariats ou candidatures.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main className="page-statique">
      <h1>Nous contacter</h1>
      <p className="sous-titre">
        Une question, une suggestion de sujet, un partenariat&nbsp;? Écrivez-nous.
      </p>

      <h2>Par e-mail</h2>
      <p>
        Rédaction&nbsp;: <a href="mailto:redaction@afrivox.com">redaction@afrivox.com</a>
        <br />
        Partenariats &amp; publicité&nbsp;:{" "}
        <a href="mailto:pub@afrivox.com">pub@afrivox.com</a>
      </p>

      <h2>Formulaire</h2>
      <FormulaireContact />
    </main>
  );
}
