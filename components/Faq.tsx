const FAQS = [
  {
    q: "対象はどの年代ですか。",
    a: "小・中学生、高校生、大学生を対象としています。年代ごとに、原体験づくり、総合型選抜への準備、就職活動で語れる経験づくりなど、目的を分けて設計します。",
  },
  {
    q: "プログラムはどのくらいの期間ですか。",
    a: "事前フェーズは渡航1ヶ月前から、現地フェーズは3泊4日〜7泊8日、事後フェーズは帰国後1〜3ヶ月です。対象や時期に応じて柔軟に設計します。",
  },
  {
    q: "渡航先はどこですか。",
    a: "タイ・バンコク、オーストラリア、スペインを起点に、現地クラブでの実践機会を提供します。今後も提携先を世界各国へ広げていきます。",
  },
  {
    q: "個別相談に、費用は発生しますか。",
    a: "発生しません。個別相談は、選手・保護者のご負担なくご利用いただけます。",
  },
];

export function Faq() {
  return (
    <section className="px-5 py-24 md:px-10">
      <div className="mx-auto max-w-page">
        <p className="kicker mb-4">FAQ</p>
        <h2 className="font-mincho text-3xl md:text-4xl">よくある質問</h2>
        <div className="mt-12 border-t border-gold/25">
          {FAQS.map((item) => (
            <details key={item.q} className="faq-item border-b border-gold/25">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-mincho text-lg md:text-xl">
                <span>{item.q}</span>
                <span className="faq-mark mt-1 shrink-0 font-latin text-base leading-none text-gold" aria-hidden>
                  +
                </span>
              </summary>
              <p className="max-w-3xl pb-6 text-sm leading-relaxed text-mute md:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
