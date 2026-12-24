import { PLAYER_VALUES } from "@/data/program";

export function ProgramValues() {
  const ages = PLAYER_VALUES.ages.filter((age) => age.title !== "小・中学生");

  return (
    <section id="value" className="surface-senior scroll-mt-36 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label text-mist">01　価値</p>
        <h2 className="mt-4 max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PLAYER_VALUES.title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">{PLAYER_VALUES.lede}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ivory/85">
          狙う出口と、その出口で求められる要素を先に置き、それを踏まえてプログラムの中身を設計しています。
        </p>

        <div className="mt-12 grid gap-8">
          {PLAYER_VALUES.outcomes.map((outcome) => {
            const age = ages.find((item) => outcome.audience.startsWith(item.title));
            return (
              <article key={outcome.audience} className="border border-mist/20 bg-[#0a1826]/75 p-6 md:p-8">
                <p className="font-mincho text-sm tracking-[0.12em] text-mist">{outcome.audience}</p>

                <div className="relative mt-8 grid gap-6 lg:grid-cols-3">
                  <div className="absolute bottom-6 left-[0.7rem] top-6 w-px bg-mist/25 lg:hidden" aria-hidden />

                  <section className="relative pl-8 lg:pl-0">
                    <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-mist bg-[#0a1826] lg:hidden" />
                    <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-mist">01　出口</p>
                    <h3 className="mt-3 font-mincho text-2xl">{outcome.exitTitle}</h3>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-mute">
                      {outcome.exits.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-mist/80" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="relative pl-8 lg:border-l lg:border-mist/15 lg:pl-6">
                    <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-mist bg-[#0a1826] lg:hidden" />
                    <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-mist">02　必要な要素</p>
                    <h3 className="mt-3 font-mincho text-2xl">{outcome.needTitle}</h3>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-mute">
                      {outcome.needs.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/70" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="relative border border-gold/20 bg-gold/5 p-5 pl-8 lg:pl-5">
                    <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-[#0a1826] lg:hidden" />
                    <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-gold">03　プログラムの中身</p>
                    <h3 className="mt-3 font-mincho text-2xl">{age?.title ?? outcome.audience}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mute">
                      この出口と必要要素を踏まえて、この年代のプログラムを設計しています。
                    </p>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ivory">
                      {(age?.points ?? []).map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/80" aria-hidden />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-ivory">{outcome.theme}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
