import type { Metadata } from "next";
import { ConsultForm } from "@/components/ConsultForm";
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
      <section className="relative overflow-hidden px-5 py-20 md:px-10">
        <img
          src={withBasePath("/assets/coach-play-03.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <h1 className="max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">小・中学生向け</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">{PROGRAM.summary}</p>
        </div>
      </section>

      <section className="border-y border-gold/20 bg-navy/30 px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">{overview.title}</h2>
          <p className="mt-6 max-w-3xl text-sm leading-[1.95] text-mute md:text-base">{overview.body}</p>
          <ul className="mt-10 max-w-3xl space-y-3 text-sm leading-relaxed text-mute md:text-base">
            {values.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/70" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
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
