export const SITE = {
  name: "Kepty Global Gateway",
  url: "https://kepty19.github.io/Kepty-Gateway",
  email: "contact@kepty.co",
  company: "株式会社Kepty",
  address: "東京都中央区銀座一丁目22番11号　銀座大竹ビジデンス 2階",
  line: "",
  locale: "ja_JP",
  description:
    "Kepty Global Gatewayは、サッカーを介したグローバル体験を提供するプログラムです。小・中学生には国際経験と人間力の成長を、高・大学生にはキャリア探究と総合型選抜・就職活動への準備を、一気通貫で届けます。",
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
