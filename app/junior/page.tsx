import type { Metadata } from "next";
import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { ListingDisclaimer } from "@/components/ListingDisclaimer";
import { PartnerDirectory } from "@/components/PartnerDirectory";
import { JUNIOR_LISTINGS } from "@/data/listings-data";
import { PROGRAM } from "@/data/program";
import { withBasePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "ユース・アカデミー世代",
  description:
    "グローバル キャリア探求プログラムと、海外留学・イベントに関連する企業、クラブの情報。",
};

export default function JuniorPage() {
  return (
    <main className="pt-24">
      <section className="relative overflow-hidden px-5 py-20 md:px-10">
        <img
          src={withBasePath("/assets/coach-play-02.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <p className="kicker mb-4">Youth & Academy</p>
          <h1 className="max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">
            若いうちから、世界を体験する。
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            {PROGRAM.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#program" className="btn-gold !font-mincho !normal-case !tracking-[0.08em]">
              プログラムの中身を見る
            </Link>
            <Link href="/#value" className="btn-ghost !font-mincho !normal-case !tracking-[0.08em]">
              選手側の価値を見る
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-gold/20 bg-navy/30 px-5 py-16 md:px-10">
        <div className="mx-auto grid min-w-0 max-w-page gap-4 md:grid-cols-3">
          <article className="panel p-7">
            <p className="kicker mb-3">Elementary & Junior High</p>
            <h2 className="font-mincho text-2xl">小・中学生</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              異文化でのプレーや生活を通じ、キャリア早期に原体験と視野の幅を築きます。
            </p>
          </article>
          <article className="panel p-7">
            <p className="kicker mb-3">High School</p>
            <h2 className="font-mincho text-2xl">高校生</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              問いを深め、総合型選抜で使える一次情報と活動報告書へつなげます。
            </p>
          </article>
          <article className="panel p-7">
            <p className="kicker mb-3">University</p>
            <h2 className="font-mincho text-2xl">大学生</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              海外クラブの経営現場で仮説を検証し、就職活動で語れる経験をつくります。
            </p>
          </article>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="kicker mb-4">Related listings</p>
          <h2 className="mb-4 font-mincho text-3xl md:text-4xl">関連する留学・イベント情報</h2>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-mute">
            海外留学・イベントに関連する企業、クラブの情報を掲載しています。
          </p>
          <PartnerDirectory kind="junior" initialItems={JUNIOR_LISTINGS} />
          <ListingDisclaimer />
        </div>
      </section>

      <ConsultForm
        title="質問・相談"
        lede="グローバル キャリア探求プログラムについて、まずは個別相談から可能です。お気軽にご相談ください。"
        context="Junior"
      />
    </main>
  );
}
