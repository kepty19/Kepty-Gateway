import { FAQS } from "@/data/faq";

export function Faq({
  items = FAQS,
}: {
  items?: { q: string; a: string }[];
}) {
  return (
    <section id="faq" className="surface-faq scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto max-w-page">
        <p className="section-label">質問</p>
        <h2 className="mt-4 font-mincho text-3xl md:text-4xl">よくある質問</h2>
        <div className="mt-12 grid gap-3">
          {items.map((item, index) => (
            <details key={item.q} className="faq-item border border-white/10 bg-charcoal/50 px-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-mincho text-lg md:text-xl">
                <span className="flex gap-4">
                  <span className="mt-1 font-mincho text-[0.78rem] tracking-[0.12em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.q}</span>
                </span>
                <span className="faq-mark mt-1 shrink-0 font-latin text-base leading-none text-gold" aria-hidden>
                  +
                </span>
              </summary>
              <p className="max-w-3xl pb-6 pl-10 text-sm leading-relaxed text-mute md:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
