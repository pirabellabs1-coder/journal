import type { MetadataRoute } from "next";
import { getRecents, RUBRIQUES_STATIQUES } from "@/lib/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pagesFixes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/a-propos`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/mentions-legales`, changeFrequency: "yearly", priority: 0.3 },
    {
      url: `${SITE_URL}/politique-confidentialite`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const rubriques: MetadataRoute.Sitemap = RUBRIQUES_STATIQUES.map((r) => ({
    url: `${SITE_URL}/rubrique/${r.slug}`,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const articles = await getRecents();
  const pagesArticles: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/article/${a.slug}`,
    lastModified: a.datePublication ? new Date(a.datePublication) : undefined,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...pagesFixes, ...rubriques, ...pagesArticles];
}
