import type { Metadata } from "next";
import { FAQS } from "@/data/faq";
import { PROGRAM, PURPOSE } from "@/data/program";
import { SITE, absoluteUrl, assetUrl } from "@/lib/site";

const OG_IMAGE = {
  url: assetUrl("/assets/coach-play-03.jpg"),
  width: 720,
  height: 479,
  alt: "サッカーの現場でプレーする選手たち",
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@type": ["Organization", "SportsOrganization"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.company,
    legalName: SITE.company,
    url: SITE.url,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressLocality: "中央区",
      addressRegion: "東京都",
      addressCountry: "JP",
    },
    brand: {
      "@type": "Brand",
      name: SITE.name,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    inLanguage: "ja",
    description: SITE.description,
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

export function programJsonLd() {
  return {
    "@type": "EducationalOccupationalProgram",
    "@id": `${SITE.url}/#program`,
    name: PROGRAM.name,
    alternateName: SITE.name,
    description: PURPOSE.paragraphs[0],
    url: `${SITE.url}/`,
    provider: { "@id": `${SITE.url}/#organization` },
    educationalProgramMode: "blended",
    occupationalCategory: "サッカー留学・国際経験、海外短期インターン、キャリア探究",
    programPrerequisites: "小・中学生、高校生、大学生",
    timeToComplete: "高・大学生は現地3泊4日〜7泊8日、事後1〜3ヶ月。小・中学生は3泊4日程度の短期〜長期留学までカスタマイズ可能",
    keywords: [
      "サッカー留学",
      "サッカー 短期留学",
      "サッカー 海外プレー",
      "総合型選抜 海外インターン",
      "就活 ガクチカ",
      "海外短期インターン",
    ].join(", "),
    availableLanguage: ["ja"],
  };
}

function faqUrl(path: string) {
  if (path.startsWith("/#")) return `${SITE.url}${path}`;
  const [page, hash] = path.split("#");
  const base = absoluteUrl(page);
  return hash ? `${base}#${hash}` : base;
}

export function faqJsonLd(
  items: { q: string; a: string }[] = FAQS,
  path = "/#faq",
) {
  const url = faqUrl(path);
  return {
    "@type": "FAQPage",
    "@id": url,
    url,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function graphJsonLd(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
