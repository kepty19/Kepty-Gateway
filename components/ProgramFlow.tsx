import { PHASES } from "@/data/program";

export function ProgramFlow() {
  return (
    <section id="program" className="surface-flow scroll-mt-36 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label">02　流れ</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">プログラムの流れ</h2>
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
  );
}
