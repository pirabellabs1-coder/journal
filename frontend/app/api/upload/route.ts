import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// Réception d'un fichier image depuis l'administration et enregistrement
// dans public/images/uploads. Renvoie l'URL publique du fichier.
// Protection légère : un jeton d'admin non vide est requis dans l'en-tête.
export const runtime = "nodejs";

const TYPES_AUTORISES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

export async function POST(request: Request) {
  const jeton = request.headers.get("x-admin-token");
  if (!jeton) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const form = await request.formData();
  const fichier = form.get("fichier");
  if (!(fichier instanceof File)) {
    return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
  }
  if (!TYPES_AUTORISES.includes(fichier.type)) {
    return NextResponse.json(
      { error: "Format non supporté (JPEG, PNG, WebP, GIF ou AVIF)." },
      { status: 400 }
    );
  }
  if (fichier.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "Fichier trop volumineux (8 Mo max)." }, { status: 400 });
  }

  const octets = Buffer.from(await fichier.arrayBuffer());
  const dossier = path.join(process.cwd(), "public", "images", "uploads");
  await mkdir(dossier, { recursive: true });

  const ext = (fichier.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const base = fichier.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "image";
  const suffixe = Math.random().toString(36).slice(2, 8);
  const nom = `${base}-${suffixe}.${ext}`;

  await writeFile(path.join(dossier, nom), octets);
  return NextResponse.json({ url: `/images/uploads/${nom}` });
}
