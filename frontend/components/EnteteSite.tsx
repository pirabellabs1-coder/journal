"use client";

import { usePathname } from "next/navigation";
import BarreSup from "./BarreSup";
import Entete from "./Entete";

// N'affiche l'en-tête public que hors de l'espace d'administration.
export default function EnteteSite() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <>
      <BarreSup />
      <Entete />
    </>
  );
}
