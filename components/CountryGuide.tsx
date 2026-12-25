"use client";

import { useEffect, useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import { ListingDisclaimer } from "@/components/ListingDisclaimer";
import { CONTINENTS } from "@/data/continents";
import { LEAGUES } from "@/data/leagues";
import {
  countryMeta,
  gvizUrl,
  parseGvizListings,
  type ListingItem,
  type ListingKind,
} from "@/lib/sheet-listings";

type Props = {
  juniorItems: ListingItem[];
  proItems: ListingItem[];
};

const MULTI = "All";

function listingCountryKey(country: string) {
  const label = countryMeta(country).label;
  return label === "All" || country === "All" || country === "ALL" || country === "複数国" ? MULTI : label;
}

function useLiveListings(kind: ListingKind, initialItems: ListingItem[]) {
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    const handler = `keptyGuide_${kind}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const runtime = window as unknown as Record<string, (payload: unknown) => void>;
    runtime[handler] = (payload: unknown) => {
      try {
        const next = parseGvizListings(payload as { table?: { rows?: { c?: ({ v?: unknown } | null)[] }[] } }, kind);
        if (next.length) setItems(next);
      } catch {
        // Keep the last synced snapshot.
      } finally {
        delete runtime[handler];
      }
    };
    script.src = gvizUrl(kind, handler);
    script.async = true;
    script.onerror = () => {
      delete runtime[handler];
    };
    document.body.appendChild(script);
    return () => {
      script.remove();
      delete runtime[handler];
    };
  }, [kind]);

  return items;
}

export function CountryGuide({ juniorItems, proItems }: Props) {
  const junior = useLiveListings("junior", juniorItems);
  const pro = useLiveListings("pro", proItems);
  const [country, setCountry] = useState(LEAGUES[0].name);

  const countries = useMemo(() => {
    const names = new Set<string>([MULTI, ...LEAGUES.map((item) => item.name)]);
    for (const item of [...junior, ...pro]) names.add(listingCountryKey(item.country));
    return [...names];
  }, [junior, pro]);

  const grouped = CONTINENTS.map((continent) => ({
    ...continent,
    countries: countries.filter((name) => {
      if (name === MULTI) return false;
      const league = LEAGUES.find((item) => item.name === name);
      if (league) return league.continent === continent.id;
      return countryMeta(name).continent === continent.id;
    }),
  })).filter((group) => group.countries.length > 0);

  const matchListing = (item: ListingItem) => {
    const key = listingCountryKey(item.country);
    if (country === MULTI) return key === MULTI;
    return key === country || key === MULTI;
  };

  const juniorList = junior.filter(matchListing);
  const proList = pro.filter(matchListing);

  return (
    <div>
      <div className="space-y-8 border border-sand/15 bg-[#16140e]/70 p-5 md:p-7">
        <div>
          <p className="mb-3 font-mincho text-sm tracking-[0.08em] text-sand">対象</p>
          <CountryChip
            name={MULTI}
            active={country === MULTI}
            onSelect={() => setCountry(MULTI)}
          />
        </div>
        {grouped.map((group) => (
          <div key={group.id}>
            <p className="mb-3 font-mincho text-sm tracking-[0.08em] text-sand">{group.labelJa}</p>
            <div className="flex min-w-0 flex-wrap gap-2">
              {group.countries.map((name) => (
                <CountryChip
                  key={name}
                  name={name}
                  active={country === name}
                  onSelect={() => setCountry(name)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-4">
        {country !== MULTI && countryMeta(country).flag ? (
          <Flag code={countryMeta(country).flag!} name={country} size="lg" />
        ) : null}
        <h3 className="font-mincho text-3xl">{country}</h3>
      </div>

      <ListingBlock
        lede="渡航先・提携先のクラブ情報です。"
        items={juniorList}
      />
      <ListingBlock
        title="企業・クラブ・代理人"
        lede="海外挑戦に関連する企業、クラブ、代理人の情報です。"
        items={proList}
      />
      <ListingDisclaimer />
    </div>
  );
}

function ListingBlock({
  title,
  lede,
  items,
}: {
  title?: string;
  lede: string;
  items: ListingItem[];
}) {
  return (
    <section className="mt-8 border border-white/10 bg-ink/35 p-6 md:p-8">
      {title ? <p className="section-label text-sand">{title}</p> : null}
      <p className={`${title ? "mt-3 " : ""}text-sm leading-relaxed text-mute`}>{lede}</p>
      {items.length === 0 ? (
        <p className="mt-6 text-sm text-mute">この国の掲載先はありません。</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => {
            return (
              <article key={`${item.name}-${item.country}`} className="border border-white/10 bg-charcoal/70 p-6">
                <h4 className="font-mincho text-2xl leading-snug">{item.name}</h4>
                {item.period ? (
                  <p className="mt-3 font-mincho text-[0.78rem] tracking-[0.06em] text-gold">{item.period}</p>
                ) : null}
                {item.feature ? <p className="mt-3 text-sm leading-relaxed text-mute">{item.feature}</p> : null}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function CountryChip({
  name,
  active,
  onSelect,
}: {
  name: string;
  active: boolean;
  onSelect: () => void;
}) {
  const meta = countryMeta(name === MULTI ? "All" : name);
  const league = LEAGUES.find((item) => item.name === name);
  const flag = league?.flag ?? meta.flag;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex items-center gap-2.5 border px-3 py-2 transition ${
        active ? "border-sand bg-sand/15 text-ivory" : "border-white/10 text-mute hover:border-sand/50"
      }`}
    >
      {flag ? <Flag code={flag} name={name} /> : null}
      <span className="font-mincho text-[0.82rem] tracking-[0.06em]">{name}</span>
    </button>
  );
}
