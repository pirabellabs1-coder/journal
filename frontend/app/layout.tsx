import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import EnteteSite from "@/components/EnteteSite";
import PiedSite from "@/components/PiedSite";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AFRIVOX — L'actualité de l'Afrique et du monde en continu",
    template: "%s — AFRIVOX",
  },
  description:
    "AFRIVOX, média d'information indépendant : toute l'actualité africaine et internationale en continu. Politique, économie, sport, culture et technologie.",
  keywords: [
    "actualité Afrique",
    "actualité internationale",
    "info Afrique",
    "économie africaine",
    "sport africain",
    "culture africaine",
  ],
  authors: [{ name: "Rédaction AFRIVOX" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "AFRIVOX",
    title: "AFRIVOX — L'actualité de l'Afrique et du monde",
    description:
      "Média d'information indépendant : l'actualité africaine et internationale en continu.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "AFRIVOX",
    description: "L'actualité de l'Afrique et du monde en continu.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('afrivox-theme');if(t==='dark'){document.documentElement.dataset.theme='dark';}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        {/* Script AdSense : chargé uniquement si l'identifiant éditeur est défini. */}
        {ADSENSE_CLIENT && (
          <Script
            id="adsense-script"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        <EnteteSite />
        {children}
        <PiedSite />
      </body>
    </html>
  );
}
