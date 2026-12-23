export type Partner = {
  id: string;
  name: string;
  logo?: string;
};

export const PLATINUM_PARTNERS: Partner[] = [{ id: "platinum-1", name: "プラチナパートナー" }];

export const GOLD_PARTNERS: Partner[] = [
  { id: "gold-1", name: "ゴールドパートナー" },
  { id: "gold-2", name: "ゴールドパートナー" },
  { id: "gold-3", name: "ゴールドパートナー" },
];

export const SILVER_PARTNERS: Partner[] = [
  { id: "silver-1", name: "シルバーパートナー" },
  { id: "silver-2", name: "シルバーパートナー" },
  { id: "silver-3", name: "シルバーパートナー" },
];
