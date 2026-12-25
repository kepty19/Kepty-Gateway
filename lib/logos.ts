import fs from "fs";
import path from "path";

export type LogoItem = {
  name: string;
  file: string;
  src: string;
};

const IMAGE_EXT = /\.(png|jpe?g|gif|webp|svg)$/i;

export function logoDisplayName(file: string) {
  return file
    .normalize("NFC")
    .replace(IMAGE_EXT, "")
    .replace(/\.pdf$/i, "")
    .replace(/\.svg$/i, "")
    .replace(/_/g, " ")
    .trim();
}

export function loadLogos(folder: "参加クラブ" | "協賛企業・団体"): LogoItem[] {
  const dir = path.join(process.cwd(), "public", folder);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => !file.startsWith(".") && IMAGE_EXT.test(file))
    .sort((a, b) => logoDisplayName(a).localeCompare(logoDisplayName(b), "ja"))
    .map((file) => ({
      name: logoDisplayName(file),
      file,
      src: `/${folder}/${file}`,
    }));
}
