export const SITE = {
  name: "Kepty Global Gateway",
  url: "https://kepty19.github.io/Kepty-Gateway",
  email: "contact@kepty.co",
  company: "株式会社Kepty",
  address: "東京都中央区銀座一丁目22番11号　銀座大竹ビジデンス 2階",
  line: "",
  locale: "ja_JP",
  description:
    "Kepty Global Gatewayは、サッカーを介したグローバル体験を提供するプログラムです。小・中学生にはサッカー留学や国際経験を、高・大学生には総合型選抜や就活の武器になる海外短期インターンを届けます。",
};

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE.url}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

export function assetUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}
