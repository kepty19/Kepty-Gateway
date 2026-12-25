import { PLAYER_VALUES } from "@/data/program";

function ExitIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
      <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" />
    </svg>
  );
}

function NeedsIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
      <rect x="10" y="8" width="28" height="32" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 18h16M16 24h16M16 30h10" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ProgramIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
      <path d="M10 34V16l14-6 14 6v18l-14 6-14-6Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M24 10v30M10 16l14 6 14-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function FlowArrow({ vertical = false }: { vertical?: boolean }) {
  if (vertical) {
    return (
      <div className="flex justify-center py-1 text-gold lg:hidden" aria-hidden>
        <svg viewBox="0 0 24 36" className="h-8 w-5">
          <path d="M12 2v26" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 22l6 8 6-8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
    );
  }

  return (
    <div className="hidden items-center justify-center text-gold lg:flex" aria-hidden>
      <svg viewBox="0 0 36 24" className="h-6 w-8">
        <path d="M2 12h26" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M22 6l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

function BulletList({ items, tone = "mute" }: { items: string[]; tone?: "mute" | "ivory" }) {
  return (
    <ul className={`mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed ${tone === "ivory" ? "text-ivory" : "text-mute"}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const STEPS = [
  { no: "01", label: "出口", title: "狙う出口", note: "先にゴールを置く", Icon: ExitIcon },
  { no: "02", label: "要素", title: "求められる要素", note: "出口から必要な力を洗い出す", Icon: NeedsIcon },
  { no: "03", label: "プログラム", title: "プログラムの中身", note: "要素を満たす体験を設計する", Icon: ProgramIcon },
];

export function ProgramValues() {
  const ages = PLAYER_VALUES.ages.filter((age) => age.title !== "小・中学生");

  return (
    <section id="value" className="surface-senior scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label text-mist">01　価値</p>
        <h2 className="mt-4 max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PLAYER_VALUES.title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">{PLAYER_VALUES.lede}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ivory/85">
          狙う出口を先に置き、そこで求められる要素を洗い出し、その要素が身につくようにプログラムの中身を設計しています。
        </p>

        <div className="mt-10 grid gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {STEPS.map((step, index) => (
            <div key={step.no} className="contents">
              <article className="flex items-start gap-4 border border-white/10 bg-ink/30 p-4 md:p-5">
                <div className="text-gold">
                  <step.Icon />
                </div>
                <div>
                  <p className="font-mincho text-[0.75rem] tracking-[0.14em] text-mist">
                    {step.no}　{step.label}
                  </p>
                  <h3 className="mt-2 font-mincho text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{step.note}</p>
                </div>
              </article>
              {index < STEPS.length - 1 ? (
                <>
                  <FlowArrow />
                  <FlowArrow vertical />
                </>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8">
          {PLAYER_VALUES.outcomes.map((outcome) => {
            const age = ages.find((item) => outcome.audience.startsWith(item.title));
            return (
              <article key={outcome.audience} className="border border-mist/20 bg-[#0a1826]/75 p-6 md:p-8">
                <p className="font-mincho text-sm tracking-[0.12em] text-mist">{outcome.audience}</p>

                <div className="mt-8 grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
                  <section className="border border-mist/20 bg-[#081422]/70 p-5">
                    <div className="flex items-center gap-3 text-mist">
                      <ExitIcon />
                      <p className="font-mincho text-[0.78rem] tracking-[0.14em]">{outcome.exitLabel}</p>
                    </div>
                    <h3 className="mt-4 font-mincho text-2xl">{outcome.exitTitle}</h3>
                    {"exitLead" in outcome && outcome.exitLead ? (
                      <p className="mt-4 text-sm leading-relaxed text-ivory">{outcome.exitLead}</p>
                    ) : null}
                    <BulletList items={outcome.exits} />
                  </section>

                  <FlowArrow />
                  <FlowArrow vertical />

                  <section className="border border-mist/20 bg-[#081422]/70 p-5">
                    <div className="flex items-center gap-3 text-gold">
                      <NeedsIcon />
                      <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-mist">{outcome.needLabel}</p>
                    </div>
                    <h3 className="mt-4 font-mincho text-2xl">{outcome.needTitle}</h3>
                    <BulletList items={outcome.needs} />
                  </section>

                  <FlowArrow />
                  <FlowArrow vertical />

                  <section className="border border-gold/25 bg-gold/5 p-5">
                    <div className="flex items-center gap-3 text-gold">
                      <ProgramIcon />
                      <p className="font-mincho text-[0.78rem] tracking-[0.14em]">03　プログラムの中身</p>
                    </div>
                    <h3 className="mt-4 font-mincho text-2xl">{outcome.programTitle}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mute">
                      この出口と必要要素を踏まえて、プログラムを設計しています。
                    </p>
                    <BulletList items={age?.points ?? []} tone="ivory" />
                  </section>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
