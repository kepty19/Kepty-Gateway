"use client";

import { useEffect, useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import { ListingDisclaimer } from "@/components/ListingDisclaimer";
import { CONTINENTS } from "@/data/continents";
import { GENDERS, LEAGUES, type GenderId } from "@/data/leagues";
import {
  PERIOD_FILTERS,
  countryMeta,
  gvizUrl,
  parseGvizListings,
  type ListingItem,
  type ListingKind,
  type PeriodFilterId,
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
  const [gender, setGender] = useState<GenderId>("men");
  const [categoryId, setCategoryId] = useState(LEAGUES[0].divisions.men[0].id);
  const [period, setPeriod] = useState<PeriodFilterId>("all");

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

  const league = LEAGUES.find((item) => item.name === country);
  const categories = league?.divisions[gender] ?? [];
  const category = categories.find((item) => item.id === categoryId) ?? categories[0];

  const selectCountry = (next: string) => {
    setCountry(next);
    const nextLeague = LEAGUES.find((item) => item.name === next);
    if (nextLeague) setCategoryId(nextLeague.divisions[gender][0].id);
  };

  const selectGender = (next: GenderId) => {
    setGender(next);
    if (league) setCategoryId(league.divisions[next][0].id);
  };

  const matchListing = (item: ListingItem) => {
    const key = listingCountryKey(item.country);
    if (country === MULTI) return key === MULTI;
    return key === country || key === MULTI;
  };

  const juniorList = junior.filter((item) => {
    if (!matchListing(item)) return false;
    if (period === "all") return true;
    const match = PERIOD_FILTERS.find((entry) => entry.id === period)?.match ?? "";
    return Boolean(item.period?.includes(match));
  });
  const proList = pro.filter(matchListing);

  return (
    <div>
      <div className="space-y-8 border border-sand/15 bg-[#16140e]/70 p-5 md:p-7">
        <div>
          <p className="mb-3 font-mincho text-sm tracking-[0.08em] text-sand">対象</p>
          <CountryChip
            name={MULTI}
            active={country === MULTI}
            onSelect={() => selectCountry(MULTI)}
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
                  onSelect={() => selectCountry(name)}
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

      {league && category ? (
        <section className="mt-8 border border-white/10 bg-ink/35 p-6 md:p-8">
          <p className="section-label text-sand">リーグ・移籍情報</p>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            リーグ時期、移籍期間、外国人枠、ビザなどの情報です。
          </p>

          <p className="mb-3 mt-8 font-mincho text-[0.8rem] tracking-[0.12em] text-sand">カテゴリー</p>
          <div className="flex min-w-0 flex-wrap gap-2">
            {GENDERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectGender(item.id)}
                className={`border px-3 py-2 font-mincho text-[0.82rem] tracking-[0.04em] transition ${
                  gender === item.id
                    ? "border-sand bg-sand/15 text-ivory"
                    : "border-white/10 text-mute hover:border-sand/50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex min-w-0 flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategoryId(item.id)}
                className={`border px-3 py-2 font-mincho text-[0.82rem] tracking-[0.04em] transition ${
                  category.id === item.id
                    ? "border-sand bg-sand/15 text-ivory"
                    : "border-white/10 text-mute hover:border-sand/50"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <InfoCard label="リーグの時期" body={category.leaguePeriod} />
            <div className="border border-sand/15 bg-[#16140e]/80 p-5">
              <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-sand">移籍期間</p>
              <p className="text-sm">夏 {category.summerWindow}</p>
              <p className="mt-1 text-sm">冬 {category.winterWindow}</p>
            </div>
            <div className="border border-sand/15 bg-[#16140e]/80 p-5">
              <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-sand">外国人枠</p>
              <p>{category.foreignCap}</p>
              {category.asianQuota ? (
                <p className="mt-3 border-t border-sand/20 pt-3 text-sm text-sand">{category.asianQuota}</p>
              ) : (
                <p className="mt-3 text-sm text-mute/70">アジア専用枠なし</p>
              )}
            </div>
            <InfoCard label="ビザ" body={category.visa} mute />
          </div>

          <div className="mt-4 flex flex-col gap-3 border border-gold/20 bg-gold/5 p-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-gold">プレーしている日本人</p>
              <p className="font-mincho text-4xl text-gold">{category.japanesePlayers}</p>
            </div>
            <p className="max-w-md text-sm text-mute">{category.japaneseNote}</p>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-mute/70">
            各国連盟・リーグ公式、Transfermarktの公開ロスター、Wikipedia、現地報道を突合した概要です。人数・規則は年度で改定されます。最終判断は個別相談にてご確認ください。
          </p>
        </section>
      ) : (
        <p className="mt-8 text-sm leading-relaxed text-mute">
          この対象には、国別のリーグ・移籍情報はありません。Allの掲載情報を表示しています。
        </p>
      )}

      <ListingBlock
        title="留学・イベント情報"
        lede="海外留学・イベントに関連する企業、クラブの情報です。"
        items={juniorList}
        period={period}
        onPeriod={setPeriod}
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

function InfoCard({ label, body, mute }: { label: string; body: string; mute?: boolean }) {
  return (
    <div className="border border-sand/15 bg-[#16140e]/80 p-5">
      <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-sand">{label}</p>
      <p className={mute ? "text-sm leading-relaxed text-mute" : undefined}>{body}</p>
    </div>
  );
}

function ListingBlock({
  title,
  lede,
  items,
  period,
  onPeriod,
}: {
  title: string;
  lede: string;
  items: ListingItem[];
  period?: PeriodFilterId;
  onPeriod?: (next: PeriodFilterId) => void;
}) {
  return (
    <section className="mt-8 border border-white/10 bg-ink/35 p-6 md:p-8">
      <p className="section-label text-sand">{title}</p>
      <p className="mt-3 text-sm leading-relaxed text-mute">{lede}</p>
      {period && onPeriod ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {PERIOD_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onPeriod(item.id)}
              className={`border px-3 py-1.5 font-mincho text-[0.82rem] tracking-[0.08em] ${
                period === item.id ? "border-sand bg-sand/15 text-ivory" : "border-white/10 text-mute"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
      {items.length === 0 ? (
        <p className="mt-6 text-sm text-mute">この国の掲載先はありません。</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => {
            const meta = countryMeta(item.country);
            return (
              <article key={`${item.name}-${item.country}`} className="border border-white/10 bg-charcoal/70 p-6">
                <div className="flex items-center gap-2.5">
                  {meta.flag ? <Flag code={meta.flag} name={meta.label} /> : null}
                  <p className="font-mincho text-[0.78rem] tracking-[0.06em] text-mute">{meta.label}</p>
                </div>
                <h4 className="mt-4 font-mincho text-2xl leading-snug">{item.name}</h4>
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
