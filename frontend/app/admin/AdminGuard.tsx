"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { effacerJeton, getJeton, setJeton, verifierJeton } from "@/lib/admin";

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const [etat, setEtat] = useState<"chargement" | "connecte" | "deconnecte">(
    "chargement"
  );
  const [saisie, setSaisie] = useState("");
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const jeton = getJeton();
    if (!jeton) {
      setEtat("deconnecte");
      return;
    }
    verifierJeton(jeton).then((ok) => setEtat(ok ? "connecte" : "deconnecte"));
  }, []);

  async function connecter(e: React.FormEvent) {
    e.preventDefault();
    setErreur("");
    const ok = await verifierJeton(saisie.trim());
    if (ok) {
      setJeton(saisie.trim());
      setEtat("connecte");
    } else {
      setErreur("Jeton incorrect. Vérifiez la clé d'administration.");
    }
  }

  function deconnecter() {
    effacerJeton();
    setEtat("deconnecte");
  }

  if (etat === "chargement") {
    return <div className="admin-centre">Chargement…</div>;
  }

  if (etat === "deconnecte") {
    return (
      <div className="admin-connexion">
        <div className="admin-carte-connexion">
          <div className="logo" style={{ justifyContent: "center", marginBottom: 6 }}>
            AFRI<span className="vox">VOX</span>
          </div>
          <h1>Administration</h1>
          <p>Saisissez la clé d&apos;administration pour accéder au tableau de bord.</p>
          <form onSubmit={connecter}>
            <input
              type="password"
              placeholder="Clé d'administration"
              value={saisie}
              onChange={(e) => setSaisie(e.target.value)}
              autoFocus
            />
            <button type="submit" className="bouton-principal" style={{ width: "100%", justifySelf: "stretch" }}>
              Se connecter
            </button>
            {erreur && <p className="admin-erreur">{erreur}</p>}
          </form>
          <Link href="/" className="admin-lien-retour">
            ← Retour au site
          </Link>
        </div>
      </div>
    );
  }

  return <AdminContexte deconnecter={deconnecter}>{children}</AdminContexte>;
}

// Fournit la fonction de déconnexion au cadre admin via un contexte simple.
import { createContext, useContext } from "react";
const CtxDeco = createContext<() => void>(() => {});
export function useDeconnexion() {
  return useContext(CtxDeco);
}
function AdminContexte({
  deconnecter,
  children,
}: {
  deconnecter: () => void;
  children: React.ReactNode;
}) {
  return <CtxDeco.Provider value={deconnecter}>{children}</CtxDeco.Provider>;
}
