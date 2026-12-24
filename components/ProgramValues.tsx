import { PLAYER_VALUES } from "@/data/program";

export function ProgramValues() {
  return (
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
  );
}
