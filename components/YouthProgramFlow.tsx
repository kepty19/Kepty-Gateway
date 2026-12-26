const DAYS = ["1日目", "2日目", "3日目", "4日目"] as const;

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
            <li key={day} className="relative pb-12 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pt-8">
              <span
                className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-ink md:top-0"
                aria-hidden
              />
              <h3 className="font-mincho text-2xl">{day}</h3>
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
