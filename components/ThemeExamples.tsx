import { THEMES } from "@/data/program";

const COLUMNS = ["No.", "種別", "問い・テーマ", "渡航先", "出口の学部・業界"] as const;

export function ThemeExamples() {
  return (
    <section id="themes" className="surface-themes scroll-mt-36 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label text-sand">03　テーマ</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">問い・テーマの例</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
          高校・大学生は、関心と進路に合わせて問いを設定します。現地での調査と提案を、志望学部や就職先の文脈へつなげます。
        </p>

        <div className="mt-12 hidden border border-sand/15 bg-[#12160f]/80 md:block">
          <div className="grid grid-cols-[3.5rem_9.5rem_minmax(0,1.4fr)_7.5rem_minmax(0,1fr)] gap-4 border-b border-sand/15 px-5 py-4">
            {COLUMNS.map((column) => (
              <p key={column} className="font-mincho text-[0.75rem] tracking-[0.12em] text-sand">
                {column}
              </p>
            ))}
          </div>
          {THEMES.map((theme, index) => (
            <article
              key={theme.category}
              className="grid grid-cols-[3.5rem_9.5rem_minmax(0,1.4fr)_7.5rem_minmax(0,1fr)] items-start gap-4 border-b border-sand/10 px-5 py-5 last:border-b-0"
            >
              <p className="font-mincho text-[0.78rem] tracking-[0.12em] text-sand">{String(index + 1).padStart(2, "0")}</p>
              <p className="font-mincho text-sm tracking-[0.04em] text-gold">{theme.category}</p>
              <p className="text-sm leading-relaxed text-ivory md:text-base">{theme.question}</p>
              <p className="font-mincho text-sm tracking-[0.04em] text-mist">{theme.destination}</p>
              <p className="text-sm leading-relaxed text-mute">{theme.exit}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:hidden">
          {THEMES.map((theme, index) => (
            <article key={theme.category} className="border border-sand/15 bg-[#12160f]/80 px-5 py-5">
              <dl className="grid gap-3">
                <div>
                  <dt className="font-mincho text-[0.72rem] tracking-[0.12em] text-sand">No.</dt>
                  <dd className="mt-1 font-mincho text-sm text-ivory">{String(index + 1).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt className="font-mincho text-[0.72rem] tracking-[0.12em] text-sand">種別</dt>
                  <dd className="mt-1 font-mincho text-sm text-gold">{theme.category}</dd>
                </div>
                <div>
                  <dt className="font-mincho text-[0.72rem] tracking-[0.12em] text-sand">問い・テーマ</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ivory">{theme.question}</dd>
                </div>
                <div>
                  <dt className="font-mincho text-[0.72rem] tracking-[0.12em] text-sand">渡航先</dt>
                  <dd className="mt-1 font-mincho text-sm text-mist">{theme.destination}</dd>
                </div>
                <div>
                  <dt className="font-mincho text-[0.72rem] tracking-[0.12em] text-sand">出口の学部・業界</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-mute">{theme.exit}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
