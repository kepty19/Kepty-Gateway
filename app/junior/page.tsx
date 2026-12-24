import type { Metadata } from "next";
import { ConsultForm } from "@/components/ConsultForm";
import { JuniorNav } from "@/components/JuniorNav";
import { LeagueExplorer } from "@/components/LeagueExplorer";
import { ListingDisclaimer } from "@/components/ListingDisclaimer";
import { PageTrail } from "@/components/PageTrail";
import { PartnerDirectory } from "@/components/PartnerDirectory";
import { PathSwitch } from "@/components/PathSwitch";
import { ProgramFlow } from "@/components/ProgramFlow";
import { ProgramValues } from "@/components/ProgramValues";
import { ThemeExamples } from "@/components/ThemeExamples";
import { JUNIOR_LISTINGS } from "@/data/listings-data";
import { PRO_LISTINGS } from "@/data/listings-data";
import { PROGRAM } from "@/data/program";
import { withBasePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "高・大学生向け",
  description:
    "高校生・大学生向けのグローバル キャリア探求プログラムと、海外挑戦に関連する企業、クラブ、代理人の情報。",
};

export default function JuniorPage() {
  return (
    <main className="pt-24">
      <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20">
        <img
          src={withBasePath("/assets/coach-play-02.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/85 to-ink" />
        <div className="relative mx-auto min-w-0 max-w-page">
          <PageTrail
            items={[
              { href: "/", label: "ホーム" },
              { href: "/#paths", label: "探求プログラム" },
              { label: "高・大学生向け" },
            ]}
          />
          <p className="font-mincho text-[0.78rem] tracking-[0.16em] text-mist">高・大学生向け</p>
          <h1 className="mt-4 max-w-3xl font-mincho text-4xl leading-tight md:text-5xl">進路とキャリアへつなげる</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">{PROGRAM.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["価値", "流れ", "テーマ", "国別情報", "関連情報", "掲載先"].map((label) => (
              <span key={label} className="border border-mist/25 bg-navy/50 px-3 py-1.5 font-mincho text-[0.78rem] tracking-[0.08em] text-mist">
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <JuniorNav />

      <ProgramValues />
      <ProgramFlow />
      <ThemeExamples />

      <section id="leagues" className="surface-senior scroll-mt-36 px-5 py-20 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-mist">04　国別情報</p>
          <h2 className="mt-4 mb-4 font-mincho text-3xl md:text-4xl">国別のリーグ・移籍情報</h2>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-mute">
            海外移籍に関連するリーグ時期、移籍期間、外国人枠、ビザなどの情報を国別に掲載しています。
          </p>
          <LeagueExplorer />
        </div>
      </section>

      <section id="listings" className="surface-listings scroll-mt-36 px-5 py-16 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label">05　関連情報</p>
          <h2 className="mt-4 mb-4 font-mincho text-3xl md:text-4xl">関連する留学・イベント情報</h2>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-mute">
            海外留学・イベントに関連する企業、クラブの情報を掲載しています。
          </p>
          <PartnerDirectory kind="junior" initialItems={JUNIOR_LISTINGS} />
          <ListingDisclaimer />
        </div>
      </section>

      <section id="partners" className="scroll-mt-36 bg-[#121820] px-5 py-16 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label">06　掲載先</p>
          <h2 className="mt-4 mb-4 font-mincho text-3xl md:text-4xl">企業・クラブ・代理人</h2>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-mute">
            海外挑戦に関連する企業、クラブ、代理人の情報を掲載しています。
          </p>
          <PartnerDirectory kind="pro" initialItems={PRO_LISTINGS} />
          <ListingDisclaimer />
        </div>
      </section>

      <PathSwitch current="junior" />

      <ConsultForm
        title="質問・相談"
        lede="グローバル キャリア探求プログラムについて、まずは個別相談から可能です。お気軽にご相談ください。"
        context="Junior"
      />
    </main>
  );
}
