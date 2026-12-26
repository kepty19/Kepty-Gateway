const DAYS = [
  {
    title: "1日目",
    items: ["午前：日本の空港出発・移動", "午後：都市部の観光"],
  },
  {
    title: "2日目",
    items: ["午前：現地の大会・練習参加", "午後：現地の大会・練習参加"],
  },
  {
    title: "3日目",
    items: ["午前：現地の大会・練習参加", "午後：現地の大会・練習参加"],
  },
  {
    title: "4日目",
    items: ["午前：大会振り返り・都市部の観光", "午後：移動・日本の空港到着"],
  },
] as const;

export function YouthProgramFlow() {
  return (
    <section id="program" className="surface-flow scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label">流れ</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">プログラムの流れ</h2>

        <ol className="relative mt-14 md:grid md:grid-cols-4 md:gap-8">
          <div
            className="absolute bottom-4 left-[5px] top-2 w-px bg-gold/30 md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto"
            aria-hidden
          />
          {DAYS.map((day) => (
            <li key={day.title} className="relative pb-12 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pt-8">
              <span
                className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-ink md:top-0"
                aria-hidden
              />
              <h3 className="font-mincho text-2xl">{day.title}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mute md:text-[0.95rem]">
                {day.items.map((item) => (
                  <li key={item}>・{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm leading-relaxed text-mute">
          ※上記は一例です。対象や時期に応じて柔軟に設計します。また、長期留学などのカスタマイズも可能です。
        </p>
      </div>
    </section>
  );
}
