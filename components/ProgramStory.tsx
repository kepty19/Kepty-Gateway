import Link from "next/link";
import { BUSINESS, DESTINATIONS, PLAYER_VALUES, PURPOSE } from "@/data/program";

export function ProgramStory() {
  const youth = BUSINESS.items[0];
  const high = BUSINESS.items[1];
  const univ = BUSINESS.items[2];

  return (
    <>
      <section id="purpose" className="surface-purpose scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto grid min-w-0 max-w-page gap-10 lg:grid-cols-[11rem_1fr] lg:gap-16">
          <div>
            <p className="section-label">01　目的</p>
            <div className="mt-6 hidden h-24 w-px bg-gradient-to-b from-gold to-transparent lg:block" />
          </div>
          <div>
            <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PURPOSE.title}</h2>
            <div className="mt-10 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
              <p>{PURPOSE.paragraphs[0]}</p>
              <p className="text-ivory">{PURPOSE.paragraphs[1]}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="business" className="surface-overview scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-sand">02　サービス概要</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">{BUSINESS.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">{BUSINESS.lede}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/85">
            年代は3つですが、進むページは2つです。小・中学生は専用ページ、高校生と大学生は同じ高・大学生向けページへ進みます。
          </p>

          <div className="mt-12 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            <Link
              href="/pro/"
              className="group flex min-h-[320px] flex-col border border-sand/25 bg-[linear-gradient(165deg,#1c1912_0%,#12160f_100%)] p-7 transition hover:border-sand md:p-8"
            >
              <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-sand">小・中学生向けページ</p>
              <h3 className="mt-5 font-mincho text-3xl leading-snug">{youth.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-[1.9] text-mute">{youth.body}</p>
              <p className="mt-8 font-mincho text-[0.88rem] tracking-[0.08em] text-sand">このページへ進む →</p>
            </Link>

            <div className="border border-mist/25 bg-[linear-gradient(165deg,#0d1c2e_0%,#081422_100%)] p-7 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-mist">高・大学生向けページ</p>
                  <h3 className="mt-3 font-mincho text-2xl md:text-3xl">高校生・大学生はこちら</h3>
                </div>
                <Link href="/junior/" className="font-mincho text-[0.88rem] tracking-[0.08em] text-mist hover:text-ivory">
                  このページへ進む →
                </Link>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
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
            </div>
          </div>
        </div>
      </section>

      <section id="paths" className="surface-paths scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label">03　年代を選ぶ</p>
          <h2 className="mt-4 max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PLAYER_VALUES.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">{PLAYER_VALUES.lede}</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mute">
            詳細は年代ごとに分かれます。該当するカードから、専用ページへ進んでください。
          </p>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Link
              href="/pro/"
              className="group relative min-h-[360px] overflow-hidden border border-sand/30 bg-[linear-gradient(160deg,#1a1810_0%,#12160f_55%,#0c1410_100%)] p-8 transition hover:border-sand md:p-10"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-sand/10" />
              <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">小・中学生向け</p>
              <h3 className="mt-5 font-mincho text-3xl leading-snug md:text-[2.2rem]">原体験と視野を広げる</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
                異文化でのプレーや生活を通じ、キャリアの早い段階で原体験と視野の幅を築きます。
              </p>
              <ul className="mt-8 space-y-2 text-sm text-ivory/90">
                {["原体験と視野の拡大", "世界基準のプレー機会", "将来の選択肢を早いうちから増やす"].map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-sand/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 font-mincho text-[0.88rem] tracking-[0.08em] text-sand">小・中学生向けのページへ →</p>
            </Link>

            <Link
              href="/junior/"
              className="group relative min-h-[360px] overflow-hidden border border-mist/25 bg-[linear-gradient(160deg,#0b1a2b_0%,#081422_55%,#07090d_100%)] p-8 transition hover:border-mist md:p-10"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-mist/10" />
              <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-mist">高・大学生向け</p>
              <h3 className="mt-5 font-mincho text-3xl leading-snug md:text-[2.2rem]">進路とキャリアへつなげる</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
                キャリア探究、総合型選抜、就職活動につながる現場体験と、海外挑戦に関する情報を掲載しています。
              </p>
              <ul className="mt-8 space-y-2 text-sm text-ivory/90">
                {["問いと一次情報の蓄積", "志望理由・就職活動への接続", "国別のリーグ・留学情報"].map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-mist/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 font-mincho text-[0.88rem] tracking-[0.08em] text-mist">高・大学生向けのページへ →</p>
            </Link>
          </div>
        </div>
      </section>

      <section id="destinations" className="surface-destinations scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-mist">04　渡航先</p>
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
