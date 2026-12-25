import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { LogoShowcase } from "@/components/LogoShowcase";
import { ProgramStory } from "@/components/ProgramStory";
import { Faq } from "@/components/Faq";
import { PROGRAM } from "@/data/program";
import { withBasePath } from "@/lib/paths";

export default function HomePage() {
  return (
    <main>
      <section className="relative min-h-screen overflow-hidden">
        <img
          src={withBasePath("/assets/coach-play-03.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_62%] opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-[#081018]/70 to-ink" />
        <div className="pitch-grid absolute inset-0 opacity-35" />
        <div className="relative mx-auto flex min-h-screen max-w-page flex-col justify-end px-5 pb-16 pt-32 md:px-10 md:pb-20">
          <p className="mb-7 max-w-full font-latin text-[0.78rem] font-medium uppercase tracking-[0.16em] text-gold sm:text-lg sm:tracking-[0.28em] md:text-2xl md:tracking-[0.34em]">
            Kepty Global Gateway
          </p>
          <p className="mb-4 font-mincho text-sm tracking-[0.12em] text-gold md:text-base">{PROGRAM.name}</p>
          <h1 className="font-mincho text-[clamp(1.7rem,4.6vw,3.75rem)] leading-[1.35]">
            リアルな体験を、
            <br />
            グローバルの場で。
          </h1>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-mute md:text-lg">
            海外クラブの現場で問いを深め、
            <br className="hidden sm:block" />
            その経験を進路とキャリアへつなげる。
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:max-w-2xl">
            <Link href="/pro/" className="btn-sand min-h-[3.4rem] bg-sand/10">
              小・中学生向けを見る
            </Link>
            <Link href="/junior/" className="btn-mist min-h-[3.4rem]">
              高・大学生向けを見る
            </Link>
          </div>
        </div>
      </section>

      <ProgramStory />
      <LogoShowcase />

      <ConsultForm
        title="質問・相談"
        lede="グローバル キャリア探求プログラムについて、お気軽にご相談ください。小・中学生、高校生、大学生、保護者の方まで、まずは非公開の個別相談から可能です。"
        context="Gateway"
      />
      <Faq />
    </main>
  );
}
