"use client";

import { useState } from "react";

export default function FormulaireContact() {
  const [envoye, setEnvoye] = useState(false);

  function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Démo sans serveur : branchez ici votre service d'envoi d'e-mails
    // (Formspree, Brevo, une route API Next.js, etc.).
    setEnvoye(true);
    e.currentTarget.reset();
  }

  return (
    <form className="formulaire" onSubmit={soumettre}>
      <div>
        <label htmlFor="nom">Nom</label>
        <input id="nom" name="nom" type="text" required />
      </div>
      <div>
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" required />
      </div>
      <div>
        <label htmlFor="sujet">Sujet</label>
        <input id="sujet" name="sujet" type="text" required />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required></textarea>
      </div>
      <button type="submit" className="bouton-principal">
        Envoyer
      </button>
      {envoye && (
        <p className="message-infolettre" style={{ color: "var(--c-economie)" }}>
          Merci&nbsp;! Votre message a bien été envoyé. La rédaction vous
          répondra dans les meilleurs délais.
        </p>
      )}
    </form>
  );
}
