import Link from "next/link";
import { BUSINESS } from "@/data/program";

export function GuideLinks() {
  const youth = BUSINESS.items[0];
  const high = BUSINESS.items[1];
  const univ = BUSINESS.items[2];

  return (
    <section id="guides" className="surface-overview scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label">概要</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">年代と目的に合わせた利用</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
          我々は、グローバルキャリア探求プログラムを通じて、年代や目的に応じた海外体験を提供しております。サッカー留学や海外短期インターンをご検討の方も、年代ごとの入口から内容をご確認いただけます。
        </p>

        <div id="business" className="mt-12 grid scroll-mt-28 gap-5 md:grid-cols-2">
          <Link
            href="/pro/"
            className="flex min-h-[220px] flex-col border border-gold/40 bg-[#080b10] p-7 transition hover:border-gold"
          >
            <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-gold">小・中学生向け</p>
            <h3 className="mt-4 font-mincho text-2xl leading-snug">小・中学生向けはこちら</h3>
            <p className="mt-4 text-sm leading-[1.9] text-mute">{youth.body}</p>
            <p className="mt-4 flex-1 text-sm leading-[1.9] text-mute">
              サッカー留学、短期留学、海外でのプレーを考えている方向けに、現地の大会・練習参加による国際経験と、短期から長期までのカスタマイズを案内します。
            </p>
            <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-gold">このページへ進む →</p>
          </Link>

          <Link
            href="/junior/"
            className="flex min-h-[220px] flex-col border border-gold/40 bg-[#080b10] p-7 transition hover:border-gold"
          >
            <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-gold">高・大学生向け</p>
            <h3 className="mt-4 font-mincho text-2xl leading-snug">高校生・大学生はこちら</h3>
            <p className="mt-4 text-sm leading-[1.9] text-mute">
              高校生向けは、{high.body}
            </p>
            <p className="mt-4 text-sm leading-[1.9] text-mute">
              大学生向けは、{univ.body}
            </p>
            <p className="mt-4 flex-1 text-sm leading-[1.9] text-mute">
              総合型選抜の武器、就活のガクチカ、海外短期インターンを探している方向けに、海外クラブの現場経験を進路と就職活動で語れる形へつなげる内容を案内します。
            </p>
            <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-gold">このページへ進む →</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
