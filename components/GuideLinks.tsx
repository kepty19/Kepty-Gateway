import Link from "next/link";

const GUIDES = [
  {
    href: "/soccer-ryugaku/",
    label: "小・中学生向け",
    title: "サッカー留学を検討している方へ",
    body: "サッカー留学、短期留学、海外でのプレーを考えている方向けの案内です。現地の大会・練習参加による国際経験と、短期から長期までのカスタマイズを説明します。",
  },
  {
    href: "/overseas-intern/",
    label: "高・大学生向け",
    title: "総合型選抜・就活のための海外短期インターン",
    body: "総合型選抜の武器、就活のガクチカ、海外インターンを探している方向けの案内です。海外クラブの現場経験を、進路と就職活動で語れる形へつなげる内容です。",
  },
];

export function GuideLinks() {
  return (
    <section id="guides" className="surface-overview scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label">案内</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">目的に合わせて案内を見る</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
          サッカー留学や海外短期インターンという言葉で探している方も、年代ごとの目的に合わせて内容を確認できます。
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="flex min-h-[220px] flex-col border border-white/10 bg-[#080b10]/70 p-7 transition hover:border-gold/50"
            >
              <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-gold">{guide.label}</p>
              <h3 className="mt-4 font-mincho text-2xl leading-snug">{guide.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-[1.9] text-mute">{guide.body}</p>
              <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-gold">案内を見る →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
