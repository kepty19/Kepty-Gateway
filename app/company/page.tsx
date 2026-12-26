import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { PageTrail } from "@/components/PageTrail";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "会社情報",
  description:
    "株式会社Keptyの会社情報。Kepty Global Gateway（グローバル キャリア探求プログラム）を運営しています。所在地は東京都中央区銀座一丁目22番11号 銀座大竹ビジデンス 2階。",
  path: "/company/",
});

function Fact({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 border-t border-gold/20 py-8 first:border-t-0 md:grid-cols-[9.5rem_1fr] md:gap-10">
      <dt className="font-mincho text-[0.92rem] tracking-[0.08em] text-gold">{label}</dt>
      <dd className="min-w-0 text-ivory">{children}</dd>
    </div>
  );
}

export default function CompanyPage() {
  return (
    <main id="main-content" className="pt-24">
      <JsonLd
        data={graphJsonLd([
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: "ホーム", path: "/" },
            { name: "会社情報", path: "/company/" },
          ]),
        ])}
      />
      <section className="surface-purpose px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-page">
          <PageTrail items={[{ href: "/", label: "ホーム" }, { label: "会社情報" }]} />
          <p className="section-label">会社</p>
          <h1 className="mt-4 font-mincho text-4xl leading-tight md:text-5xl">会社情報</h1>
          <h2 className="mt-14 font-mincho text-2xl md:text-3xl">概要</h2>

          <dl className="mt-4 max-w-3xl border border-white/10 bg-charcoal/50 px-6 md:px-8">
            <Fact label="商号">
              <p>{SITE.company}</p>
            </Fact>
            <Fact label="サービス">
              <p>{SITE.name}</p>
            </Fact>
            <Fact label="住所">
              <p>{SITE.address}</p>
            </Fact>
            <Fact label="Email">
              <p>{SITE.email}</p>
            </Fact>
          </dl>
        </div>
      </section>
    </main>
  );
}
