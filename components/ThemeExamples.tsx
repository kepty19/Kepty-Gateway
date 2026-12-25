import { THEMES } from "@/data/program";

const COLUMNS = ["No.", "種別", "問い・テーマ", "渡航先", "出口の学部・業界"] as const;

export function ThemeExamples() {
  return (
    <section id="themes" className="surface-themes scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label text-sand">03　テーマ</p>
        <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">問い・テーマの例</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
          高校・大学生は、関心と進路に合わせて問いを設定します。現地での調査と提案を、志望学部や就職先の文脈へつなげます。
        </p>

        <div className="mt-12 hidden border border-sand/15 bg-[#12160f]/80 md:block">
          <div className="grid grid-cols-[3.5rem_9.5rem_minmax(0,1.4fr)_7.5rem_minmax(0,1fr)] gap-4 border-b border-sand/15 px-5 py-4">
            {COLUMNS.map((column) => (
              <p key={column} className="font-mincho text-[0.75rem] tracking-[0.12em] text-sand">
                {column}
              </p>
            ))}
          </div>
          {THEMES.map((theme, index) => 