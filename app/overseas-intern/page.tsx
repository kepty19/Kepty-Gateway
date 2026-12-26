import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageTrail } from "@/components/PageTrail";
import { OVERSEAS_INTERN_FAQS } from "@/data/guides";
import { withBasePath } from "@/lib/paths";
import { breadcrumbJsonLd, faqJsonLd, graphJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "総合型選抜・就活のための海外短期インターン",
  description:
    "総合型選抜や就活の武器になる海外短期インターン。海外クラブの現場経験を、ガクチカや志望理由として言語化します。",
  path: "/overseas-intern/",
  keywords: [
    "総合型選抜 海外インターン",
    "総合型選抜 武器",
    "就活 ガクチカ 海外留学",
    "就活 武器 海外インターン",
    "海外短期インターン",
    "海外インターン",
  ],
});

export default function OverseasInternPage() {
  return (
    <main id="main-content" className="bg-[#080b10] pt-24">
      <JsonLd
        data={graphJsonLd([
          faqJsonLd(OVERSEAS_INTERN_FAQS, "/overseas-intern/#faq"),
          breadcrumbJsonLd([
            { name: "ホーム", path: "/" },
            { name: "総合型選抜・就活のための海外短期インターン", path: "/overseas-intern/" },
          ]),
        ])}
      />
      <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20">
        <img
          src={withBasePath("/assets/coach-play-02.jpg")}
          alt="高・大学生向けプログラムの海外クラブ現場"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080b10]/70 via-[#080b10]/88 to-[#080b10]" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <PageTrail
            items={[
              { href: "/", label: "ホーム" },
              { label: "海外短期インターン" },
            ]}
          />
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-mist">高・大学生向け</p>
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">
            総合型選抜・就活のための海外短期インターン
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            総合型選抜の武器、就活のガクチカ、海外インターンを探している高校生・大学生向けの案内です。海外クラブの現場経験を、進路とキャリアで語れる形へつなげるプログラムです。
          </p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label">内容</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">海外クラブの現場を、進路と就活の武器にする</h2>
          <div className="mt-8 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
            <p>
              高校生向けは、自らの原点から問いを深め、海外現地での一次情報収集と仮説検証を行います。帰国後は志望理由書や活動報告書として言語化し、総合型選抜の準備につなげます。
            </p>
            <p>
              大学生向けは、海外サッカークラブの経営現場で仮説を検証し、クラブ関係者や経営者へ提言します。帰国後はES（ガクチカ）や面接で語れる経験として接続します。
            </p>
            <p>
              現地フェーズは3泊4日〜7泊8日です。事前は渡航1ヶ月前から、事後は帰国後1〜3ヶ月です。渡航先の起点はタイ、オーストラリア、スペインです。
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/junior/" className="btn-mist">
              高・大学生向けプログラムを見る
            </Link>
            <Link href="/#consult" className="btn-ghost">
              個別相談する
            </Link>
          </div>
        </div>
      </section>

      <Faq items={OVERSEAS_INTERN_FAQS} />

      <ConsultForm
        title="お問い合わせ"
        lede="総合型選抜や就活のための海外短期インターンについて、まずは個別相談から可能です。"
        context="OverseasIntern"
      />
    </main>
  );
}
