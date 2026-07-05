import Link from "next/link";

export default function NonTrouve() {
  return (
    <main className="page-statique" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "4rem", color: "var(--rouge)" }}>404</h1>
      <p className="sous-titre">
        Cette page n&apos;existe pas ou a été déplacée.
      </p>
      <p>
        <Link href="/" className="bouton-principal" style={{ display: "inline-block" }}>
          Retour à l&apos;accueil
        </Link>
      </p>
    </main>
  );
}
