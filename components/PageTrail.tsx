import Link from "next/link";

export function PageTrail({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <nav aria-label="現在地" className="mb-8 flex flex-wrap items-center gap-2 text-[0.78rem] tracking-[0.06em] text-mute">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 ? <span className="text-gold/50">/</span> : null}
          {item.href ? (
            <Link href={item.href} className="transition hover:text-gold">
              {item.label}
            </Link>
          ) : (
            <span className="text-ivory">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
