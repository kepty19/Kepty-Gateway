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
          <p className="kicker mb-4">{PURPOSE.kicker}</p>
          <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PURPOSE.title}</h2>
          <div className="mt-10 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
            <p>{PURPOSE.paragraphs[0]}</p>
            <p className="text-ivory">{PURPOSE.paragraphs[1]}</p>
          </div>
        </div>
      </section>

      <section id="business" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="kicker mb-4">{BUSINESS.kicker}</p>
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">{BUSINESS.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">{BUSINESS.lede}</p>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {BUSINESS.items.map((item) => (
              <li key={item.n} className="group panel relative overflow-hidden p-7 transition hover:border-gold">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="kicker">{item.n}</p>
                <h3 className="mt-8 font-mincho text-xl leading-snug md:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="value" className="scroll-mt-28 border-y border-gold/20 bg-navy/30 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="kicker mb-4">{PLAYER_VALUES.kicker}</p>
          <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PLAYER_VALUES.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">{PLAYER_VALUES.lede}</p>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {PLAYER_VALUES.ages.map((age) => (
              <article key={age.title} className="panel p-7">
                <h3 className="font-mincho text-2xl">{age.title}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-mute">
                  {age.points.map((point) => (
                    <li key={point} className="border-t border-gold/15 pt-3 first:border-t-0 first:pt-0">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {PLAYER_VALUES.outcomes.map((outcome) => (
              <article key={outcome.audience} className="panel p-7 md:p-8">
                <p className="kicker mb-3">{outcome.audience}</p>
                <h3 className="font-mincho text-2xl">{outcome.exitTitle}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mute">
                  {outcome.exits.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h4 className="mt-8 font-mincho text-xl">{outcome.needTitle}</h4>
                <ol className="mt-4 space-y-2 text-sm leading-relaxed text-mute">
                  {outcome.needs.map((item, index) => (
                    <li key={item}>
                      {index + 1}. {item}
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm leading-relaxed text-ivory">{outcome.theme}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="program" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="kicker mb-4">Program</p>
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">プログラムの中身</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            渡航前の仮説構築から帰国後のアウトプットまでを一気通貫で設計します。3つのフェーズをやり切ることで、実体験と経験をその後の武器へ昇華します。事前・事後のフェーズは、進学や就職に強みのある人員が担当します。
          </p>

          <ol className="mt-12 grid gap-4 lg:grid-cols-3">
            {PHASES.map((phase) => (
              <li key={phase.n} className="panel flex flex-col p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="kicker">{phase.n}</p>
                  <p className="text-xs tracking-[0.08em] text-gold">{phase.period}</p>
                </div>
                <h3 className="mt-6 font-mincho text-2xl">{phase.title}</h3>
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
          <p className="kicker mb-4">Questions</p>
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">テーマ・問いの例</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            高校・大学生は、関心と進路に合わせて問いを設定します。現地での調査と提案を、志望学部や就職先の文脈へつなげます。
          </p>
          <div className="mt-12 grid gap-4 md:hidden">
            {THEMES.map((theme) => (
              <article key={theme.no} className="panel p-6">
                <p className="kicker">
                  {theme.no} ／ {theme.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory">{theme.question}</p>
                <p className="mt-3 text-sm leading-relaxed text-mute">{theme.exit}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[720px] border-t border-gold/25 text-left text-sm">
              <thead>
                <tr className="border-b border-gold/25 text-gold">
                  <th className="py-4 pr-4 font-mincho font-medium">No.</th>
                  <th className="py-4 pr-4 font-mincho font-medium">カテゴリ</th>
                  <th className="py-4 pr-4 font-mincho font-medium">問い・テーマ</th>
                  <th className="py-4 font-mincho font-medium">出口</th>
                </tr>
              </thead>
              <tbody>
                {THEMES.map((theme) => (
                  <tr key={theme.no} className="border-b border-gold/15 align-top">
                    <td className="py-4 pr-4 font-latin text-gold">{theme.no}</td>
                    <td className="py-4 pr-4 text-ivory">{theme.category}</td>
                    <td className="py-4 pr-4 leading-relaxed text-mute">{theme.question}</td>
                    <td className="py-4 leading-relaxed text-mute">{theme.exit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="destinations" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="kicker mb-4">Destinations</p>
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">海外渡航先・訪問クラブの例</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            育成・市場・文化が異なるタイ・オーストラリア・スペインを起点に、多様な現地クラブでの実践機会を提供します。今後も提携先を世界各国へ広げ、選択肢を拡充していきます。
          </p>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {DESTINATIONS.map((item) => (
              <article key={item.place} className="panel p-7">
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
