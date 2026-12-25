"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "ホーム", no: "01" },
  { href: "/#business", label: "プログラム", no: "02" },
  { href: "/pro/", label: "小・中学生", no: "03", tone: "sand" },
  { href: "/junior/", label: "高・大学生", no: "04", tone: "mist" },
  { href: "/company/", label: "会社情報", no: "05" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(href);
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/15 bg-[#07090d]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link href="/" className="min-w-0 shrink font-latin text-[0.68rem] uppercase tracking-[0.18em] text-gold sm:tracking-brand">
          Kepty
          <span className="mt-0.5 block text-[0.58rem] tracking-[0.14em] text-mute sm:tracking-[0.2em]">
            Global Gateway
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap font-mincho text-[0.88rem] tracking-[0.06em] transition ${
                  active ? "text-gold" : "text-mute hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/#consult"
            className="inline-flex items-center justify-center border border-gold/50 bg-gold/10 px-4 py-2 font-mincho text-[0.8rem] tracking-[0.08em] text-gold transition hover:border-gold hover:bg-gold hover:text-ink"
          >
            気軽に相談
          </Link>
        </nav>

        <button
          type="button"
          className="border border-gold/35 px-3 py-1.5 font-mincho text-[0.82rem] tracking-[0.08em] text-gold lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          {open ? "閉じる" : "メニュー"}
        </button>
      </div>

      {open ? (
        <div
          id="site-menu"
          className="border-t border-gold/15 bg-[linear-gradient(180deg,#0b1218_0%,#081018_100%)] px-5 py-6 lg:hidden"
        >
          <p className="section-label">メニュー</p>
          <nav className="mt-5 flex flex-col" aria-label="Mobile">
            {LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              const tone =
                link.tone === "sand" ? "text-sand" : link.tone === "mist" ? "text-mist" : "text-ivory";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-baseline gap-4 border-b border-white/10 py-4"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-mincho text-[0.75rem] tracking-[0.14em] text-gold">{link.no}</span>
                  <span className={`font-mincho text-lg tracking-[0.06em] ${active ? "text-gold" : tone}`}>
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>
          <Link
            href="/#consult"
            className="btn-sand mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            気軽に相談
          </Link>
        </div>
      ) : null}
    </header>
  );
}
