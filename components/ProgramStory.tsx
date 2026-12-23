import {
  BUSINESS,
  DESTINATIONS,
  PHASES,
  PLAYER_VALUES,
  PURPOSE,
  THEMES,
} from "@/data/program";

export function ProgramStory() {
  return (
    <>
      <section id="purpose" className="scroll-mt-28 border-y border-gold/20 bg-navy/30 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PURPOSE.title}</h2>
          <div className="mt-10 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
            <p>{PURPOSE.paragraphs[0]}</p>
            <p className="text-ivory">{PURPOSE.paragraphs[1]}</p>
          </div>
        </div>
      </section>

      <section id="business" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">{BUSINESS.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">{BUSINESS.lede}</p>
          <div className="mt-12 divide-y divide-gold/20 border-y border-gold/20">
            {BUSINESS.items.map((item) => (
              <article
                key={item.title}
                className="grid gap-3 py-8 md:grid-cols-[9.5rem_1fr] md:items-start md:gap-12"
              >
                <h3 className="font-mincho text-xl leading-snug text-gold md:text-2xl">{item.title}</h3>
                <p className="max-w-3xl text-sm leading-[1.95] text-mute md:text-base">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="value" className="scroll-mt-28 border-y border-gold/20 bg-navy/30 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PLAYER_VALUES.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">{PLAYER_VALUES.lede}</p>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {PLAYER_VALUES.ages.map((age) => (
              <article key={age.title}>
                <h3 className="border-b border-gold/25 pb-3 font-mincho text-2xl">{age.title}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-mute">
                  {age.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/70" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {PLAYER_VALUES.outcomes.map((outcome) => (
              <article key={outcome.audience}>
                <p className="font-mincho text-sm tracking-[0.08em] text-gold">{outcome.audience}</p>
                <h3 className="mt-3 font-mincho text-2xl">{outcome.exitTitle}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mute">
                  {outcome.exits.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/70" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <h4 className="mt-8 font-mincho text-xl">{outcome.needTitle}</h4>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mute">
                  {outcome.needs.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/70" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-ivory">{outcome.theme}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="program" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">プログラムの流れ</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            渡航前の仮説構築から帰国後のアウトプットまでを一気通貫で設計します。3つのフェーズをやり切ることで、実体験と経験をその後の武器へ昇華します。事前・事後のフェーズは、進学や就職に強みのある人員が担当します。
          </p>

          <ol className="relative mt-14 md:grid md:grid-cols-3 md:gap-10">
            <div
              className="absolute bottom-4 left-[5px] top-2 w-px bg-gold/30 md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto"
              aria-hidden
            />
            {PHASES.map((phase) => (
              <li key={phase.title} className="relative pb-12 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pt-8">
                <span
                  className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-ink md:top-0"
                  aria-hidden
                />
                <p className="font-mincho text-sm tracking-[0.06em] text-gold">{phase.period}</p>
                <h3 className="mt-2 font-mincho text-2xl">{phase.title}</h3>
                <ul className="mt-5 space-y-4 text-sm leading-relaxed text-mute">
                  {phase.items.map((item) => (
                    <li key={item.audience}>
                      <p className="text-ivory">{item.audience}</p>
                      <p className="mt-1">{item.body}</p>
                    </li>
                  ))}
                </ul>
                {"note" in phase && phase.note ? (
                  <p className="mt-5 text-xs leading-relaxed text-mute/75">{phase.note}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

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

      <section id="destinations" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">海外渡航先・訪問クラブの例</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            育成・市場・文化が異なるタイ・オーストラリア・スペインを起点に、多様な現地クラブでの実践機会を提供します。今後も提携先を世界各国へ広げ、選択肢を拡充していきます。
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {DESTINATIONS.map((item) => (
              <article key={item.place} className="border-t border-gold/25 pt-6">
                <h3 className="font-mincho text-2xl">{item.place}</h3>
                <p className="mt-3 text-sm tracking-[0.04em] text-gold">{item.theme}</p>
                <p className="mt-4 text-sm leading-relaxed text-mute">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
