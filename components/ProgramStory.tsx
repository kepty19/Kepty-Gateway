import { PURPOSE } from "@/data/program";

export function ProgramStory() {
  return (
    <section id="purpose" className="surface-purpose scroll-mt-28 px-5 py-24 md:px-10">
      <div className="mx-auto min-w-0 max-w-page">
        <p className="section-label">目的</p>
        <h2 className="mt-4 max-w-3xl font-mincho text-3xl leading-snug md:text-4xl">{PURPOSE.title}</h2>
        <div className="mt-6 max-w-3xl space-y-5 text-sm leading-[2] text-ivory md:text-base">
          {PURPOSE.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
