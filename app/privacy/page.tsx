import { JsonLd } from "@/components/JsonLd";
import { PageTrail } from "@/components/PageTrail";
import { breadcrumbJsonLd, graphJsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "プライバシー",
  description:
    "株式会社Keptyのプライバシーポリシー。お問い合わせで取得した氏名・メールアドレス・メッセージの利用目的と第三者提供について説明します。",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <main id="main-content" className="pt-24">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "ホーム", path: "/" },
            { name: "プライバシー", path: "/privacy/" },
          ]),
        ])}
      />
      <section className="surface-purpose px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-page">
          <PageTrail items={[{ href: "/", label: "ホーム" }, { label: "プライバシー" }]} />
          <p className="section-label">方針</p>
          <h1 className="mt-4 font-mincho text-4xl">プライバシーポリシー</h1>
          <div className="mt-8 max-w-2xl space-y-4 border border-white/10 bg-charcoal/50 p-6 text-sm leading-relaxed text-mute md:p-8">
            <p>
              {SITE.company}（以下、当社）は、お問い合わせフォーム等で取得した氏名・メールアドレス・メッセージを、相談への回答およびサービス案内の目的でのみ利用します。
            </p>
            <p>
              法令に基づく場合を除き、本人の同意なく第三者へ提供しません。お問い合わせは {SITE.email}{" "}
              まで。
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
