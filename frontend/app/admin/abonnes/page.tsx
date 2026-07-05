"use client";

import { useCallback, useEffect, useState } from "react";
import { listerAbonnes, supprimerAbonne, type Abonne } from "@/lib/admin";
import AdminGuard from "../AdminGuard";
import AdminChrome from "../AdminChrome";

function dateLisible(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function GestionAbonnes() {
  const [abonnes, setAbonnes] = useState<Abonne[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  const charger = useCallback(async () => {
    setChargement(true);
    try {
      setAbonnes(await listerAbonnes());
      setErreur("");
    } catch {
      setErreur("Impossible de charger les abonnés. Le backend est-il démarré ?");
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    charger();
  }, [charger]);

  async function supprimer(id: number, courriel: string) {
    if (!confirm(`Désabonner « ${courriel} » ?`)) return;
    try {
      await supprimerAbonne(id);
      setAbonnes((l) => l.filter((a) => a.id !== id));
    } catch {
      alert("La suppression a échoué.");
    }
  }

  function exporterCSV() {
    const lignes = [
      "courriel,date_inscription,actif",
      ...abonnes.map((a) => `${a.courriel},${a.dateInscription},${a.actif}`),
    ];
    const blob = new Blob([lignes.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = "abonnes-afrivox.csv";
    lien.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="admin-page">
      <div className="admin-entete">
        <div>
          <h1>Abonnés à la newsletter</h1>
          <p>{abonnes.length} inscrit{abonnes.length > 1 ? "s" : ""} à la lettre d&apos;information.</p>
        </div>
        {abonnes.length > 0 && (
          <button className="bouton-principal" onClick={exporterCSV}>
            <i className="fas fa-file-csv"></i> Exporter en CSV
          </button>
        )}
      </div>

      {erreur && <p className="admin-erreur">{erreur}</p>}
      {chargement ? (
        <p>Chargement…</p>
      ) : abonnes.length === 0 ? (
        <p className="aucun-resultat">
          Aucun abonné pour le moment. Les inscriptions via le formulaire du site
          apparaîtront ici.
        </p>
      ) : (
        <div className="admin-tableau-wrap">
          <table className="admin-tableau">
            <thead>
              <tr>
                <th>Adresse e-mail</th>
                <th>Date d&apos;inscription</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {abonnes.map((a) => (
                <tr key={a.id}>
                  <td className="admin-titre-cell">{a.courriel}</td>
                  <td>{dateLisible(a.dateInscription)}</td>
                  <td>
                    <span className={a.actif ? "badge-actif" : "badge-inactif"}>
                      {a.actif ? "Actif" : "Inactif"}
                    </span>
                  </td>
                  <td className="admin-actions">
                    <button
                      onClick={() => supprimer(a.id, a.courriel)}
                      className="admin-action-suppr"
                    >
                      Désabonner
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default function PageAbonnes() {
  return (
    <AdminGuard>
      <AdminChrome active="abonnes">
        <GestionAbonnes />
      </AdminChrome>
    </AdminGuard>
  );
}
