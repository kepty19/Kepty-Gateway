import Link from "next/link";
import { BUSINESS } from "@/data/program";

export function GuideLinks() {
  const youth = BUSINESS.items[0];
  const high = BUSINESS.items[1];
  const univ = BUSINESS.items[2];

  return (
    <section id="guides" className="surface-overview scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label">案内</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">目的に合わせて案内を見る</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
          {BUSINESS.lede}
          サッカー留学や海外短期インターンという言葉で探している方も、年代ごとの入口から内容を確認できます。
        </p>

        <div id="business" className="mt-12 grid scroll-mt-28 gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <Link
            href="/pro/"
            className="group flex min-h-[320px] flex-col border border-sand/25 bg-[linear-gradient(165deg,#1c1912_0%,#12160f_100%)] p-7 transition hover:border-sand md:p-8"
          >
            <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-sand">小・中学生向け</p>
            <h3 className="mt-4 font-mincho text-2xl leading-snug md:text-3xl">小・中学生向けはこちら</h3>
            <p className="mt-4 text-sm leading-[1.9] text-mute">{youth.body}</p>
            <p className="mt-4 flex-1 text-sm leading-[1.9] text-mute">
              サッカー留学、短期留学、海外でのプレーを考えている方向けに、現地の大会・練習参加による国際経験と、短期から長期までのカスタマイズを案内します。
            </p>
            <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-sand">このページへ進む →</p>
          </Link>

          <Link
            href="/junior/"
            className="flex min-h-[320px] flex-col border border-mist/25 bg-[linear-gradient(165deg,#0d1c2e_0%,#081422_100%)] p-7 transition hover:border-mist md:p-8"
          >
            <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-mist">高・大学生向け</p>
            <h3 className="mt-4 font-mincho text-2xl md:text-3xl">高校生・大学生はこちら</h3>
            <div className="mt-6 grid flex-1 gap-4 md:grid-cols-2">
              <div>
                <p className="font-mincho text-[0.75rem] tracking-[0.12em] text-mist">高校生向け</p>
                <p className="mt-3 font-mincho text-xl">{high.title}</p>
                <p className="mt-3 text-sm leading-[1.85] text-mute">{high.body}</p>
              </div>
              <div>
                <p className="font-mincho text-[0.75rem] tracking-[0.12em] text-mist">大学生向け</p>
                <p className="mt-3 font-mincho text-xl">{univ.title}</p>
                <p className="mt-3 text-sm leading-[1.85] text-mute">{univ.body}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-[1.9] text-mute">
              総合型選抜の武器、就活のガクチカ、海外短期インターンを探している方向けに、海外クラブの現場経験を進路と就職活動で語れる形へつなげる内容を案内します。
            </p>
            <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-mist">このページへ進む →</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
