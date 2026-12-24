import { THEMES } from "@/data/program";

export function ThemeExamples() {
  return (
    <section id="themes" className="scroll-mt-28 border-y border-gold/20 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <h2 className="font-mincho text-3xl leading-snug md:text-4xl">問い・テーマの例</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
          高校・大学生は、関心と進路に合わせて問いを設定します。現地での調査と提案を、志望学部や就職先の文脈へつなげます。
        </p>
        <div className="mt-12 divide-y divide-gold/15 border-y border-gold/20">
          {THEMES.map((theme) => (
            <article
              key={theme.category}
              className="grid gap-2 py-6 md:grid-cols-[10.5rem_1fr_16rem] md:items-start md:gap-8"
            >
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
