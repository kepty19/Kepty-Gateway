import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageTrail } from "@/components/PageTrail";
import { SOCCER_RYUGAKU_FAQS } from "@/data/guides";
import { withBasePath } from "@/lib/paths";
import { breadcrumbJsonLd, faqJsonLd, graphJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "サッカー留学を検討している方へ｜小・中学生の国際経験",
  description:
    "サッカー留学や海外でのプレーを考える小・中学生と保護者向け。現地の大会・練習参加による国際経験と、短期から長期までのカスタマイズを案内します。",
  path: "/soccer-ryugaku/",
  keywords: [
    "サッカー留学",
    "サッカー 短期留学",
    "サッカー 海外プレー",
    "サッカー 海外 練習参加",
    "サッカー 国際経験",
    "小中学生 サッカー留学",
  ],
});

export default function SoccerRyugakuPage() {
  return (
    <main id="main-content" className="bg-[#080b10] pt-24">
      <JsonLd
        data={graphJsonLd([
          faqJsonLd(SOCCER_RYUGAKU_FAQS, "/soccer-ryugaku/#faq"),
          breadcrumbJsonLd([
            { name: "ホーム", path: "/" },
            { name: "サッカー留学を検討している方へ", path: "/soccer-ryugaku/" },
          ]),
        ])}
      />
      <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20">
        <img
          src={withBasePath("/assets/coach-play-03.jpg")}
          alt="サッカーの現場でプレーする選手たち"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080b10]/70 via-[#080b10]/88 to-[#080b10]" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <PageTrail
            items={[
              { href: "/", label: "ホーム" },
              { label: "サッカー留学を検討している方へ" },
            ]}
          />
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">小・中学生向け</p>
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">
            サッカー留学を検討している方へ
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            サッカー留学、短期留学、海外でのプレーを探している方向けの案内です。Kepty Global
            Gatewayの小・中学生向けは、サッカーを通した国際経験のプログラムです。
          </p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-sand">できること</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">海外でプレーし、国際経験を積む</h2>
          <div className="mt-8 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
            <p>
              小・中学生向けでは、異文化でのプレーや生活を通じ、キャリアの早い段階で原体験と視野の幅を築きます。現地の大会・練習参加を通して、海外でプレーする機会があります。
            </p>
            <p>
              一例は3泊4日程度の短期です。1日目は移動と都市部の観光、2日目と3日目は現地の大会・練習参加、4日目は振り返りと帰国です。対象や時期に応じて柔軟に設計し、長期留学などのカスタマイズも可能です。
            </p>
            <p>
              渡航先の起点はタイ、オーストラリア、スペインです。世界基準のプレー機会に触れ、人間力の成長とその後のグローバルキャリア形成へつなげる内容です。
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/pro/" className="btn-sand">
              小・中学生向けプログラムを見る
            </Link>
            <Link href="/#consult" className="btn-ghost">
              個別相談する
            </Link>
          </div>
        </div>
      </section>

      <Faq items={SOCCER_RYUGAKU_FAQS} />

      <ConsultForm
        title="お問い合わせ"
        lede="サッカー留学や海外でのプレーについて、まずは個別相談から可能です。"
        context="SoccerRyugaku"
      />
    </main>
  );
}
