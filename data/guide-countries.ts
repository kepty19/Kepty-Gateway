import type { ContinentId } from "@/data/continents";

export type GuideCountry = {
  id: string;
  name: string;
  flag: string;
  continent: ContinentId;
};

export const GUIDE_COUNTRIES: GuideCountry[] = [
  { id: "spain", name: "スペイン", flag: "es", continent: "europe" },
  { id: "england", name: "イングランド", flag: "gb-eng", continent: "europe" },
  { id: "germany", name: "ドイツ", flag: "de", continent: "europe" },
  { id: "thailand", name: "タイ", flag: "th", continent: "asia" },
  { id: "malaysia", name: "マレーシア", flag: "my", continent: "asia" },
  { id: "singapore", name: "シンガポール", flag: "sg", continent: "asia" },
  { id: "korea", name: "韓国", flag: "kr", continent: "asia" },
  { id: "australia", name: "オーストラリア", flag: "au", continent: "oceania" },
];
