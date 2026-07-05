"use client";

import { usePathname } from "next/navigation";
import Pied from "./Pied";
import RetourHaut from "./RetourHaut";

// N'affiche le pied de page public que hors de l'espace d'administration.
export default function PiedSite() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <>
      <Pied />
      <RetourHaut />
    </>
  );
}
