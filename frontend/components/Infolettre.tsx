"use client";

import { useState } from "react";
import { inscrireNewsletter } from "@/lib/api";

export default function Infolettre() {
  const [message, setMessage] = useState("");
  const [envoi, setEnvoi] = useState(false);

  async function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const courriel = (form.elements.namedItem("email") as HTMLInputElement).value;
    setEnvoi(true);
    const res = await inscrireNewsletter(courriel);
    setMessage(res.message);
    setEnvoi(false);
    if (res.ok) form.reset();
  }

  return (
    <div className="bloc-infolettre">
      <h3>
        <i className="far fa-envelope"></i> La quotidienne
      </h3>
      <p>
        Chaque matin, l&apos;essentiel de l&apos;actualité africaine et
        internationale dans votre boîte mail.
      </p>
      <form onSubmit={soumettre}>
        <input
          type="email"
          name="email"
          placeholder="Votre adresse e-mail"
          required
          aria-label="Votre adresse e-mail"
        />
        <button type="submit" disabled={envoi}>
          {envoi ? "Inscription…" : "Je m'abonne"}
        </button>
        {message && <div className="message-infolettre">{message}</div>}
      </form>
    </div>
  );
}
