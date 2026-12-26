import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { CountryGuide } from "@/components/CountryGuide";
import { JsonLd } from "@/components/JsonLd";
import { PageTrail } from "@/components/PageTrail";
import { YouthProgramFlow } from "@/components/YouthProgramFlow";
import { PLAYER_VALUES } from "@/data/program";
import { withBasePath } from "@/lib/paths";
import { breadcrumbJsonLd, graphJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "小・中学生向けサッカー留学・国際経験プログラム",
  description:
    "サッカー留学や海外でのプレーを考える小・中学生向け。現地の大会・練習参加を通した国際経験と、短期から長期までのカスタマイズを案内します。",
  path: "/pro/",
  keywords: [
    "サッカー留学",
    "サッカー 短期留学",
    "サッカー 海外プレー",
    "サッカー 海外 練習参加",
    "サッカー 国際経験",
    "小中学生 サッカー",
  ],
});

function CulturePlayIcon() {
  return (
    <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden>
      <circle cx="24" cy="26" r="14.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <ellipse cx="24" cy="26" rx="6.4" ry="14.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9.8 26h28.4M12.4 18.2h23.2M12.4 33.8h23.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="39.5" cy="38.5" r="8" fill="#16140e" stroke="currentColor" strokeWidth="1.7" />
      <path d="M39.5 33.2 42.4 36l-1.1 3.6h-3.6L36.6 36Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M39.5 33.2v-2.2M42.4 36l2.2-.8M41.3 39.6l1.4 2M37.7 39.6l-1.4 2M36.6 36l-2.2-.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function WorldStandardIcon() {
  return (
    <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden>
      <circle cx="28" cy="30" r="14.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M28 20.2 32.6 24l-1.8 5.6h-5.6L23.4 24Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M28 20.2V15.8M32.6 24l4.6-2.2M30.8 29.6l3.2 4.2M25.2 29.6l-3.2 4.2M23.4 24l-4.6-2.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M18.2 40.8c2.8 2.2 6.2 3.4 9.8 3.4s7-1.2 9.8-3.4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 12.5h24" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M28 8.5v4" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function HorizonIcon() {
  return (
    <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden>
      <path d="M7 31c7.2-10 13.6-15 21-15s13.8 5 21 15c-7.2 10-13.6 15-21 15S14.2 41 7 31Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="28" cy="31" r="6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="28" cy="31" r="2.1" fill="currentColor" />
      <path d="M28 8.5v5.2M18.2 11.4l2.6 4M37.8 11.4l-2.6 4" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden>
      <circle cx="22" cy="15" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M13.2 38.5c1.4-8 4.8-12.2 8.8-12.2s7.4 4.2 8.8 12.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M33.5 31.5 43 16.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M37.2 16.5H43v5.8" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M11 43.5h34" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

const VALUE_ICONS = [CulturePlayIcon, WorldStandardIcon, HorizonIcon, GrowthIcon];

export default function ProPage() {
  const values = PLAYER_VALUES.ages[0];

  return (
    <main id="main-content" className="bg-[#080b10] pt-24">
      <JsonLd
        data={graphJsonLd([
          breadcrumbJsonLd([
            { name: "ホーム", path: "/" },
            { name: "小・中学生向け", path: "/pro/" },
          ]),
        ])}
      />
      <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20">
        <img
          src={withBasePath("/assets/coach-play-03.jpg")}
          alt="小・中学生向けプログラムのサッカー現場"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080b10]/70 via-[#080b10]/88 to-[#080b10]" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <PageTrail
            items={[
              { href: "/", label: "ホーム" },
              { href: "/#business", label: "サービス概要" },
              { label: "小・中学生向け" },
            ]}
          />
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">小・中学生向け</p>
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">国際経験を積む</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            若年期の国際体験を、サッカーを通して提供します。子供の頃に様々な人種や文化、環境を体感することで、人間力の成長やその後のグローバルキャリア形成へつなげるプログラムです。
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute">
            サッカー留学や海外でのプレーを検討している方は、
            <Link href="/soccer-ryugaku/" className="text-sand underline-offset-4 hover:underline">
              サッカー留学の案内
            </Link>
            もご覧ください。
          </p>
        </div>
      </section>

      <section className="surface-youth px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-sand">概要</p>
          <p className="mt-6 max-w-3xl leading-relaxed text-mute">
            異文化でのプレーや生活を通じ、キャリアの早い段階で原体験と視野の幅を築きます。
          </p>

          <h3 className="mt-14 font-mincho text-2xl leading-snug md:text-3xl">得られる収穫</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {values.points.map((point, index) => {
              const Icon = VALUE_ICONS[index];
              return (
                <article key={point} className="flex items-center gap-4 border border-sand/20 bg-[#16140e]/80 px-5 py-4">
                  <div className="shrink-0 text-sand">
                    <Icon />
                  </div>
                  <p className="text-sm leading-relaxed text-ivory md:text-base">{point}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <YouthProgramFlow />

      <section id="countries" className="scroll-mt-28 bg-[#080b10] px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <h2 className="mb-10 font-mincho text-3xl md:text-4xl">掲載先のクラブ</h2>
          <CountryGuide />
        </div>
      </section>

      <ConsultForm
        title="お問い合わせ"
        lede="まずは個別相談から可能です。お気軽にご相談ください。"
        context="Elementary"
      />
    </main>
  );
}
