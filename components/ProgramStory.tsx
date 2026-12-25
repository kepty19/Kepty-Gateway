import Link from "next/link";
import { BUSINESS, DESTINATIONS, PURPOSE } from "@/data/program";

export function ProgramStory() {
  const youth = BUSINESS.items[0];
  const high = BUSINESS.items[1];
  const univ = BUSINESS.items[2];

  return (
    <>
      <section id="purpose" className="surface-purpose scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label">01　目的</p>
          <h2 className="mt-4 max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PURPOSE.title}</h2>
          <div className="mt-6 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
            <p>{PURPOSE.paragraphs[0]}</p>
            <p className="text-ivory">{PURPOSE.paragraphs[1]}</p>
          </div>
        </div>
      </section>

      <section id="business" className="surface-overview scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-sand">02　サービス概要</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">{BUSINESS.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">{BUSINESS.lede}</p>

          <div className="mt-12 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            <Link
              href="/pro/"
              className="group flex min-h-[320px] flex-col border border-sand/25 bg-[linear-gradient(165deg,#1c1912_0%,#12160f_100%)] p-7 transition hover:border-sand md:p-8"
            >
              <h3 className="font-mincho text-3xl leading-snug">{youth.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-[1.9] text-mute">{youth.body}</p>
              <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-sand">このページへ進む →</p>
            </Link>

            <div className="flex min-h-[320px] flex-col border border-mist/25 bg-[linear-gradient(165deg,#0d1c2e_0%,#081422_100%)] p-7 md:p-8">
              <h3 className="font-mincho text-2xl md:text-3xl">高校生・大学生はこちら</h3>
              <div className="mt-8 grid flex-1 gap-4 md:grid-cols-2">
                <Link href="/junior/" className="border border-white/10 bg-ink/30 p-5 transition hover:border-mist/50">
                  <p className="font-mincho text-[0.75rem] tracking-[0.12em] text-mist">高校生向け</p>
                  <h4 className="mt-3 font-mincho text-xl">{high.title}</h4>
                  <p className="mt-3 text-sm leading-[1.85] text-mute">{high.body}</p>
                </Link>
                <Link href="/junior/" className="border border-white/10 bg-ink/30 p-5 transition hover:border-mist/50">
                  <p className="font-mincho text-[0.75rem] tracking-[0.12em] text-mist">大学生向け</p>
                  <h4 className="mt-3 font-mincho text-xl">{univ.title}</h4>
                  <p className="mt-3 text-sm leading-[1.85] text-mute">{univ.body}</p>
                </Link>
              </div>
              <Link href="/junior/" className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-mist hover:text-ivory">
                このページへ進む →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="surface-destinations scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-mist">03　渡航先</p>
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
    </>
  );
}
