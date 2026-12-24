"use client";

import { useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import { CONTINENTS } from "@/data/continents";
import { GENDERS, LEAGUES, type GenderId } from "@/data/leagues";

export function LeagueExplorer() {
  const [id, setId] = useState(LEAGUES[0].id);
  const [gender, setGender] = useState<GenderId>("men");
  const [categoryId, setCategoryId] = useState(LEAGUES[0].divisions.men[0].id);
  const country = LEAGUES.find((item) => item.id === id) ?? LEAGUES[0];
  const categories = country.divisions[gender];
  const category = categories.find((item) => item.id === categoryId) ?? categories[0];

  const grouped = useMemo(
    () =>
      CONTINENTS.map((continent) => ({
        ...continent,
        countries: LEAGUES.filter((item) => item.continent === continent.id),
      })).filter((group) => group.countries.length > 0),
    []
  );

  const selectCountry = (nextId: string) => {
    const next = LEAGUES.find((item) => item.id === nextId) ?? LEAGUES[0];
    const nextCategories = next.divisions[gender];
    setId(next.id);
    setCategoryId(nextCategories[0].id);
  };

  const selectGender = (next: GenderId) => {
    setGender(next);
    setCategoryId(country.divisions[next][0].id);
  };

  return (
    <div>
      <div className="space-y-8 border border-mist/15 bg-[#0a1826]/70 p-5 md:p-7">
        {grouped.map((group) => (
          <div key={group.id}>
            <p className="mb-3 font-mincho text-sm tracking-[0.08em] text-mist">{group.labelJa}</p>
            <div className="flex min-w-0 flex-wrap gap-2">
              {group.countries.map((item) => {
                const active = item.id === id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCountry(item.id)}
                    className={`flex items-center gap-2.5 border px-3 py-2 transition ${
                      active
                        ? "border-mist bg-mist/15 text-ivory"
                        : "border-white/10 text-mute hover:border-mist/50"
                    }`}
                  >
                    <Flag code={item.flag} name={item.name} />
                    <span className="font-mincho text-[0.82rem] tracking-[0.06em]">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <article className="mt-8 min-w-0 border border-white/10 bg-ink/35 p-6 md:p-8">
        <div className="mb-8 flex items-center gap-5">
          <Flag code={country.flag} name={country.name} size="lg" />
          <div>
            <h3 className="font-mincho text-3xl">{country.name}</h3>
          </div>
        </div>

        <p className="mb-3 font-mincho text-[0.8rem] tracking-[0.12em] text-mist">カテゴリー</p>
        <div className="flex min-w-0 flex-wrap gap-2">
          {GENDERS.map((item) => {
            const active = item.id === gender;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectGender(item.id)}
                className={`border px-3 py-2 font-mincho text-[0.82rem] tracking-[0.04em] transition ${
                  active
                    ? "border-mist bg-mist/15 text-ivory"
                    : "border-white/10 text-mute hover:border-mist/50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex min-w-0 flex-wrap gap-2">
          {categories.map((item) => {
            const active = item.id === category.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategoryId(item.id)}
                className={`border px-3 py-2 font-mincho text-[0.82rem] tracking-[0.04em] transition ${
                  active
                    ? "border-mist bg-mist/15 text-ivory"
                    : "border-white/10 text-mute hover:border-mist/50"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="border border-mist/15 bg-[#0a1826]/80 p-5">
            <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-mist">リーグの時期</p>
            <p>{category.leaguePeriod}</p>
          </div>
          <div className="border border-mist/15 bg-[#0a1826]/80 p-5">
            <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-mist">移籍期間</p>
            <p className="text-sm">夏 {category.summerWindow}</p>
            <p className="mt-1 text-sm">冬 {category.winterWindow}</p>
          </div>
          <div className="border border-mist/15 bg-[#0a1826]/80 p-5">
            <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-mist">外国人枠</p>
            <p>{category.foreignCap}</p>
            {category.asianQuota ? (
              <p className="mt-3 border-t border-mist/20 pt-3 text-sm text-mist">{category.asianQuota}</p>
            ) : (
              <p className="mt-3 text-sm text-mute/70">アジア専用枠なし</p>
            )}
          </div>
          <div className="border border-mist/15 bg-[#0a1826]/80 p-5">
            <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-mist">ビザ</p>
            <p className="text-sm leading-relaxed text-mute">{category.visa}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 border border-gold/20 bg-gold/5 p-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 font-mincho text-[0.8rem] tracking-[0.12em] text-gold">プレーしている日本人</p>
            <p className="font-mincho text-4xl text-gold">{category.japanesePlayers}</p>
          </div>
          <p className="max-w-md text-sm text-mute">{category.japaneseNote}</p>
        </div>
      </article>

      <p className="mt-8 text-xs leading-relaxed text-mute/70">
        各国連盟・リーグ公式、Transfermarktの公開ロスター、Wikipedia、現地報道を突合した概要です。人数・規則は年度で改定されます。最終判断は個別相談にてご確認ください。
      </p>
    </div>
  );
}
