import { DESTINATIONS } from "@/data/program";

export function Destinations() {
  return (
    <section id="destinations" className="surface-senior scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label text-mist">渡航先</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">海外渡航先・訪問クラブの例</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
          育成・市場・文化が異なるタイ・オーストラリア・スペインを起点に、多様な現地クラブでの実践機会を提供します。今後も提携先を世界各国へ広げ、選択肢を拡充していきます。
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {DESTINATIONS.map((item, index) => (
            <article key={item.place} className="min-h-[240px] border border-mist/15 bg-[#0a1826]/80 p-7">
              <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-mist">0{index + 1}</p>
              <h3 className="mt-5 font-mincho text-2xl">{item.place}</h3>
              <p className="mt-3 text-sm tracking-[0.04em] text-gold">{item.theme}</p>
              <p className="mt-4 text-sm leading-relaxed text-mute">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
