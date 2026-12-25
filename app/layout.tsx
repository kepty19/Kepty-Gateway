import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { withBasePath } from "@/lib/paths";
import { SITE } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Kepty Global Gateway | グローバル キャリア探求プログラム",
    template: "%s | Kepty Global Gateway",
  },
  description:
    "海外クラブの現場でリアルな体験を積み、進路とキャリア形成へつなげるグローバル キャリア探求プログラム。株式会社Kepty",
  openGraph: {
    title: "Kepty Global Gateway",
    description: "唯一無二の体験を、グローバルの場で。",
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: "/assets/hero-pitch.jpg" }],
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href={withBasePath("/assets/favicon.svg")} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@400;500;600&family=Noto+Serif+JP:wght@400;500;600&family=Shippori+Mincho:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-mincho antialiased">
        <div className="grain" aria-hidden />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
