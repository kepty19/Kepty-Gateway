"use client";

const ITEMS = [
  { href: "#value", label: "01 価値" },
  { href: "#program", label: "02 流れ" },
  { href: "#themes", label: "03 テーマ" },
  { href: "#leagues", label: "04 国別情報" },
  { href: "#listings", label: "05 関連情報" },
  { href: "#partners", label: "06 掲載先" },
];

export function JuniorNav() {
  return (
    <div className="sticky top-[4.4rem] z-40 border-y border-mist/20 bg-[#081422]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-page gap-2 overflow-x-auto px-5 py-3 md:px-10">
        {ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 border border-mist/20 px-3 py-1.5 font-mincho text-[0.78rem] tracking-[0.08em] text-mute transition hover:border-mist hover:text-mist"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
