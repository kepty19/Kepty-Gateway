"use client";

import { useState } from "react";
import { Flag } from "@/components/Flag";
import { CONTINENTS } from "@/data/continents";
import { GUIDE_COUNTRIES } from "@/data/guide-countries";

const MULTI = "All";

export function CountryGuide() {
  const [country, setCountry] = useState(GUIDE_COUNTRIES[0].name);

  const grouped = CONTINENTS.map((continent) => ({
    ...continent,
    countries: GUIDE_COUNTRIES.filter((item) => item.continent === continent.id),
  })).filter((group) => group.countries.length > 0);

  const selected = GUIDE_COUNTRIES.find((item) => item.name === country);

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
              {group.countries.map((item) => (
                <CountryChip
                  key={item.id}
                  name={item.name}
                  flag={item.flag}
                  active={country === item.name}
                  onSelect={() => setCountry(item.name)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-sand/25 pt-10">
        <div className="flex items-center gap-4">
          {selected ? <Flag code={selected.flag} name={selected.name} size="lg" /> : null}
          <h3 className="font-mincho text-3xl">{country}</h3>
        </div>
      </div>

      <section className="mt-8 border border-white/10 bg-ink/35 p-6 md:p-8">
        <p className="text-sm leading-relaxed text-mute">渡航先・提携先のクラブ情報です。</p>
        <p className="mt-6 text-sm leading-relaxed text-mute md:text-base">
          現在最新情報へアップデート中です。恐れ入りますが、詳細情報に関しては、以下のお問い合わせからお気軽にご連絡ください。
        </p>
      </section>
    </div>
  );
}

function CountryChip({
  name,
  flag,
  active,
  onSelect,
}: {
  name: string;
  flag?: string;
  active: boolean;
  onSelect: () => void;
}) {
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
