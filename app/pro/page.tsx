import type { Metadata } from "next";
import { ConsultForm } from "@/components/ConsultForm";
import { CountryGuide } from "@/components/CountryGuide";
import { PageTrail } from "@/components/PageTrail";
import { JUNIOR_LISTINGS, PRO_LISTINGS } from "@/data/listings-data";
import { BUSINESS, PLAYER_VALUES, PROGRAM } from "@/data/program";
import { withBasePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "小・中学生向け",
  description:
    "小・中学生向けのグローバル キャリア探求プログラム。異文化でのプレーや生活を通じ、原体験と視野の幅を築きます。",
};

export default function ProPage() {
  const overview = BUSINESS.items[0];
  const values = PLAYER_VALUES.ages[0];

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
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">原体験と視野を広げる</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">{PROGRAM.summary}</p>
        </div>
      </section>

      <section className="surface-youth px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">01　概要</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">{overview.title}</h2>
          <p className="mt-6 max-w-3xl text-sm leading-[1.95] text-mute md:text-base">{overview.body}</p>

          <h3 className="mt-14 font-mincho text-2xl leading-snug md:text-3xl">この年代で得られること</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {values.points.map((point, index) => (
              <article key={point} className="border border-sand/20 bg-[#16140e]/80 p-6">
                <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-sand">0{index + 1}</p>
                <p className="mt-3 text-sm leading-relaxed text-ivory md:text-base">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="countries" className="scroll-mt-28 bg-[#10140f] px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">02　国別情報</p>
          <h2 className="mt-4 mb-4 font-mincho text-3xl md:text-4xl">国別のリーグ・留学・掲載先</h2>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-mute">
            国を選ぶと、リーグ・移籍情報、留学・イベント情報、企業・クラブ・代理人を同じ画面で確認できます。
          </p>
          <CountryGuide juniorItems={JUNIOR_LISTINGS} proItems={PRO_LISTINGS} />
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
