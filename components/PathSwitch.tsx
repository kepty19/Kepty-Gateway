import Link from "next/link";

export function PathSwitch({ current }: { current: "pro" | "junior" }) {
  return (
    <section className="border-t border-white/10 px-5 py-14 md:px-10">
      <div className="mx-auto grid max-w-page gap-4 md:grid-cols-2">
        <Link
          href="/pro/"
          className={`border p-6 transition ${
            current === "pro"
              ? "border-sand/40 bg-[#16140e]"
              : "border-sand/20 bg-[#12140f] hover:border-sand/50"
          }`}
        >
          <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-sand">小・中学生向け</p>
          <p className="mt-3 font-mincho text-2xl">原体験と視野を広げるページ</p>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            {current === "pro" ? "現在このページを見ています。" : "小・中学生向けの内容へ進む"}
          </p>
        </Link>
        <Link
          href="/junior/"
          className={`border p-6 transition ${
            current === "junior"
              ? "border-mist/40 bg-[#0b1a2b]"
              : "border-mist/20 bg-[#081422] hover:border-mist/50"
          }`}
        >
          <p className="font-mincho text-[0.78rem] tracking-[0.14em] text-mist">高・大学生向け</p>
          <p className="mt-3 font-mincho text-2xl">進路とキャリアへつなげるページ</p>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            {current === "junior" ? "現在このページを見ています。" : "高校生・大学生向けの内容へ進む"}
          </p>
        </Link>
      </div>
    </section>
  );
}
