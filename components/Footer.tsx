import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080b10] px-5 py-12 md:px-10">
      <div className="mx-auto flex max-w-page flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="mb-3 font-mincho text-sm tracking-[0.08em] text-gold">Kepty Global Gateway</p>
          <p className="max-w-md text-sm leading-relaxed text-mute">
            唯一無二の体験を、グローバルの場で。
          </p>
        </div>
        <nav aria-label="フッター" className="flex flex-wrap gap-x-8 gap-y-2 font-mincho text-[0.82rem] tracking-[0.06em] text-mute">
          <Link href="/pro/" className="hover:text-gold">
            小・中学生向け
          </Link>
          <Link href="/junior/" className="hover:text-gold">
            高・大学生向け
          </Link>
          <Link href="/soccer-ryugaku/" className="hover:text-gold">
            サッカー留学の案内
          </Link>
          <Link href="/overseas-intern/" className="hover:text-gold">
            海外短期インターン
          </Link>
          <Link href="/#faq" className="hover:text-gold">
            よくある質問
          </Link>
          <Link href="/#consult" className="hover:text-gold">
            お問い合わせ
          </Link>
          <Link href="/company/" className="hover:text-gold">
            会社情報
          </Link>
          <Link href="/privacy/" className="hover:text-gold">
            プライバシー
          </Link>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-page break-words font-latin text-[0.62rem] tracking-[0.08em] text-mute/70 sm:tracking-[0.14em]">
        © {new Date().getFullYear()} {SITE.company} All rights reserved.
      </p>
    </footer>
  );
}
