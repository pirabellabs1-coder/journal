import { getRecents } from "@/lib/api";

export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function echapper(texte: string): string {
  return texte
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const articles = await getRecents();

  const items = articles
    .map((a) => {
      const lien = `${SITE_URL}/article/${a.slug}`;
      const date = a.datePublication ? new Date(a.datePublication).toUTCString() : "";
      return `    <item>
      <title>${echapper(a.titre)}</title>
      <link>${lien}</link>
      <guid>${lien}</guid>
      <category>${echapper(a.rubrique.libelle)}</category>
      <pubDate>${date}</pubDate>
      <description>${echapper(a.chapo ?? "")}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>AFRIVOX — L'actualité de l'Afrique et du monde</title>
    <link>${SITE_URL}</link>
    <description>Média d'information indépendant : l'actualité africaine et internationale en continu.</description>
    <language>fr-FR</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
