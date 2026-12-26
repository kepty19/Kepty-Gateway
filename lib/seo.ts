import type { Metadata } from "next";
import { FAQS } from "@/data/faq";
import { PROGRAM, PURPOSE } from "@/data/program";
import { SITE, absoluteUrl, assetUrl } from "@/lib/site";

const OG_IMAGE = {
  url: assetUrl("/assets/hero-pitch.jpg"),
  width: 1200,
  height: 630,
  alt: "Kepty Global Gateway グローバル キャリア探求プログラム",
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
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
    occupationalCategory: "サッカーを介したグローバル体験・キャリア探究",
    programPrerequisites: "小・中学生、高校生、大学生",
    timeToComplete: "高・大学生は現地3泊4日〜7泊8日、事後1〜3ヶ月。小・中学生は3泊4日程度の短期〜長期留学までカスタマイズ可能",
    availableLanguage: ["ja"],
  };
}

export function faqJsonLd() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    url: `${SITE.url}/#faq`,
    mainEntity: FAQS.map((item) => ({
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
