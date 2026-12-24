import Link from "next/link";
import { BUSINESS, DESTINATIONS, PLAYER_VALUES, PURPOSE } from "@/data/program";

export function ProgramStory() {
  return (
    <>
      <section id="purpose" className="scroll-mt-28 border-y border-gold/20 bg-navy/30 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PURPOSE.title}</h2>
          <div className="mt-10 max-w-3xl space-y-5 text-sm leading-[2] text-mute md:text-base">
            <p>{PURPOSE.paragraphs[0]}</p>
            <p className="text-ivory">{PURPOSE.paragraphs[1]}</p>
          </div>
        </div>
      </section>

      <section id="business" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">{BUSINESS.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">{BUSINESS.lede}</p>
          <div className="mt-12 divide-y divide-gold/20 border-y border-gold/20">
            {BUSINESS.items.map((item) => (
              <article
                key={item.title}
                className="grid gap-3 py-8 md:grid-cols-[11rem_1fr] md:items-start md:gap-12"
              >
                <h3 className="font-mincho text-xl leading-snug text-gold md:text-2xl">{item.title}</h3>
                <p className="max-w-3xl text-sm leading-[1.95] text-mute md:text-base">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="value" className="scroll-mt-28 border-y border-gold/20 bg-navy/30 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PLAYER_VALUES.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">{PLAYER_VALUES.lede}</p>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Link
              href="/pro/"
              className="group panel relative min-h-[280px] overflow-hidden p-8 transition hover:border-gold"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition group-hover:opacity-100" />
              <h3 className="font-mincho text-3xl leading-snug md:text-[2.1rem]">小・中学生向け</h3>
              <p className="mt-4 text-sm leading-relaxed text-mute">
                異文化でのプレーや生活を通じ、キャリアの早い段階で原体験と視野の幅を築きます。
              </p>
              <p className="mt-8 font-mincho text-[0.85rem] tracking-[0.08em] text-gold">
                小・中学生向けのページへ →
              </p>
            </Link>
            <Link
              href="/junior/"
              className="group panel relative min-h-[280px] overflow-hidden p-8 transition hover:border-gold"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition group-hover:opacity-100" />
              <h3 className="font-mincho text-3xl leading-snug md:text-[2.1rem]">高・大学生向け</h3>
              <p className="mt-4 text-sm leading-relaxed text-mute">
                キャリア探究、総合型選抜、就職活動につながる現場体験と、海外挑戦に関する情報を掲載しています。
              </p>
              <p className="mt-8 font-mincho text-[0.85rem] tracking-[0.08em] text-gold">
                高・大学生向けのページへ →
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section id="destinations" className="scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="font-mincho text-3xl leading-snug md:text-4xl">海外渡航先・訪問クラブの例</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            育成・市場・文化が異なるタイ・オーストラリア・スペインを起点に、多様な現地クラブでの実践機会を提供します。今後も提携先を世界各国へ広げ、選択肢を拡充していきます。
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {DESTINATIONS.map((item) => (
              <article key={item.place} className="border-t border-gold/25 pt-6">
                <h3 className="font-mincho text-2xl">{item.place}</h3>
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
