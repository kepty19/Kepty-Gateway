import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { CountryGuide } from "@/components/CountryGuide";
import { Destinations } from "@/components/Destinations";
import { JsonLd } from "@/components/JsonLd";
import { PageTrail } from "@/components/PageTrail";
import { ProgramFlow } from "@/components/ProgramFlow";
import { ProgramValues } from "@/components/ProgramValues";
import { ThemeExamples } from "@/components/ThemeExamples";
import { withBasePath } from "@/lib/paths";
import { breadcrumbJsonLd, graphJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "総合型選抜・就活に効く海外短期インターン｜ガクチカになる海外経験",
  description:
    "総合型選抜や就活の武器になる海外短期インターン。海外クラブの現場経験を、ガクチカや志望理由として言語化します。",
  path: "/junior/",
  keywords: [
    "総合型選抜 海外インターン",
    "総合型選抜 武器",
    "就活 ガクチカ 海外留学",
    "就活 武器 海外インターン",
    "海外短期インターン",
    "海外インターン",
  ],
});

export default function JuniorPage() {
  return (
    <main id="main-content" className="bg-[#080b10] pt-24">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "ホーム", path: "/" },
            { name: "高・大学生向け", path: "/junior/" },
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
              { href: "/#business", label: "サービス概要" },
              { label: "高・大学生向け" },
            ]}
          />
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-mist">高・大学生向け</p>
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">進路とキャリアへつなげる</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            唯一無二の国際経験がここに。海外クラブの現場で問いを深め、その経験を進路とキャリア形成へつなげるキャリア探求プログラムです。
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute">
            総合型選抜や就活の武器になる海外短期インターンを探している方は、
            <Link href="/overseas-intern/" className="text-mist underline-offset-4 hover:underline">
              海外短期インターンの案内
            </Link>
            もご覧ください。
          </p>
        </div>
      </section>

      <ProgramValues />
      <ProgramFlow />
      <ThemeExamples />
      <Destinations />

      <section id="countries" className="scroll-mt-28 bg-[#080b10] px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="mb-10 font-mincho text-3xl md:text-4xl">掲載先のクラブ</h2>
          <CountryGuide />
        </div>
      </section>

      <ConsultForm
        title="お問い合わせ"
        lede="まずは個別相談から可能です。お気軽にご相談ください。"
        context="Junior"
      />
    </main>
  );
}
