import { loadLogos } from "@/lib/logos";
import { withBasePath } from "@/lib/paths";

function LogoGrid({
  folder,
}: {
  folder: "参加クラブ" | "協賛企業・団体";
}) {
  const logos = loadLogos(folder);

  return (
    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {logos.map((logo) => (
        <figure key={logo.file} className="min-w-0">
          <div className="flex h-32 items-center justify-center bg-white p-4 sm:h-36">
            <img
              src={withBasePath(`/${encodeURIComponent(folder)}/${encodeURIComponent(logo.file)}`)}
              alt={logo.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 text-center font-mincho text-[0.82rem] leading-snug tracking-[0.04em] text-ivory">
            {logo.name}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function LogoShowcase() {
  return (
    <>
      <section id="clubs" className="surface-clubs scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label text-mist">05　参加クラブ</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">参加クラブ</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            プログラムに参加するクラブ・チームです。
          </p>
          <LogoGrid folder="参加クラブ" />
        </div>
      </section>

      <section id="sponsors" className="surface-sponsors scroll-mt-28 px-5 py-24 md:px-10">
        <div className="mx-auto min-w-0 max-w-page">
          <p className="section-label">06　協賛企業・団体</p>
          <h2 className="mt-4 font-mincho text-3xl leading-snug md:text-4xl">協賛企業・団体</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mute md:text-base">
            プログラムを支える協賛企業・団体です。
          </p>
          <LogoGrid folder="協賛企業・団体" />
        </div>
      </section>
    </>
  );
}
