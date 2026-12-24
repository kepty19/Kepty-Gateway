import { THEMES } from "@/data/program";

export function ThemeExamples() {
  return (
    <section id="themes" className="surface-themes scroll-mt-36 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label text-sand">03　テーマ</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">問い・テーマの例</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
          高校・大学生は、関心と進路に合わせて問いを設定します。現地での調査と提案を、志望学部や就職先の文脈へつなげます。
        </p>
        <div className="mt-12 grid gap-4">
          {THEMES.map((theme, index) => (
            <article
              key={theme.category}
              className="grid gap-2 border border-sand/15 bg-[#12160f]/80 px-5 py-5 md:grid-cols-[3rem_10.5rem_1fr_16rem] md:items-start md:gap-8"
            >
              <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-sand">{String(index + 1).padStart(2, "0")}</p>
              <p className="font-mincho text-sm tracking-[0.04em] text-gold">{theme.category}</p>
              <p className="text-sm leading-relaxed text-ivory md:text-base">{theme.question}</p>
              <p className="text-sm leading-relaxed text-mute">{theme.exit}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
