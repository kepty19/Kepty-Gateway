import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { withBasePath } from "@/lib/paths";
import { graphJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { SITE, absoluteUrl, assetUrl } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b10",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE.url}/`),
  title: {
    default: "Kepty Global Gateway | グローバル キャリア探求プログラム",
    template: "%s | Kepty Global Gateway",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.company, url: absoluteUrl("/company/") }],
  creator: SITE.company,
  publisher: SITE.company,
  category: "education",
  keywords: [
    "Kepty Global Gateway",
    "グローバル キャリア探求プログラム",
    "サッカー 国際経験",
    "海外クラブ 体験",
    "総合型選抜",
    "就職活動",
    "小中学生 サッカー",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Kepty Global Gateway | グローバル キャリア探求プログラム",
    description: SITE.description,
    url: absoluteUrl("/"),
    siteName: SITE.name,
    images: [
      {
        url: assetUrl("/assets/hero-pitch.jpg"),
        width: 1200,
        height: 630,
        alt: "Kepty Global Gateway グローバル キャリア探求プログラム",
      },
    ],
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kepty Global Gateway | グローバル キャリア探求プログラム",
    description: SITE.description,
    images: [assetUrl("/assets/hero-pitch.jpg")],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href={withBasePath("/assets/favicon.svg")} type="image/svg+xml" />
        <link rel="alternate" type="text/plain" title="llms.txt" href={withBasePath("/llms.txt")} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@400;500;600&family=Noto+Serif+JP:wght@400;500;600&family=Shippori+Mincho:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-mincho antialiased">
        <JsonLd data={graphJsonLd([organizationJsonLd(), websiteJsonLd()])} />
        <a href="#main-content" className="skip-link">
          本文へ移動
        </a>
        <div className="grain" aria-hidden />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
