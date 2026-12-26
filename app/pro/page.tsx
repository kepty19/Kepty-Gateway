import type { Metadata } from "next";
import { ConsultForm } from "@/components/ConsultForm";
import { CountryGuide } from "@/components/CountryGuide";
import { PageTrail } from "@/components/PageTrail";
import { YouthProgramFlow } from "@/components/YouthProgramFlow";
import { withBasePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "小・中学生向け",
  description:
    "小・中学生向けのグローバル キャリア探求プログラム。若年期の国際体験を、サッカーを通して提供します。",
};

export default function ProPage() {
  return (
    <main className="pt-24">
      <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20">
        <img
          src={withBasePath("/assets/coach-play-03.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1810] via-pitch/90 to-ink" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <PageTrail
            items={[
              { href: "/", label: "ホーム" },
              { href: "/#business", label: "サービス概要" },
              { label: "小・中学生向け" },
            ]}
          />
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">小・中学生向け</p>
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">国際経験を積む</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            若年期の国際体験を、サッカーを通して提供します。子供の頃に様々な人種や文化、環境を体感することで、人間力の成長やその後のグローバルキャリア形成へつなげるプログラムです。
          </p>
        </div>
      </section>

      <section className="surface-youth px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">概要</p>
          <p className="mt-6 max-w-3xl text-sm leading-[1.95] text-mute md:text-base">
            異文化でのプレーや生活を通じ、キャリアの早い段階で原体験と視野の幅を築きます。
          </p>
        </div>
      </section>

      <YouthProgramFlow />

      <section id="countries" className="scroll-mt-28 bg-[#10140f] px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="mb-10 font-mincho text-3xl md:text-4xl">掲載先のクラブ</h2>
          <CountryGuide />
        </div>
      </section>

      <ConsultForm
        title="質問・相談"
        lede="グローバル キャリア探求プログラムについて、まずは個別相談から可能です。お気軽にご相談ください。"
        context="Elementary"
      />
    </main>
  );
}
