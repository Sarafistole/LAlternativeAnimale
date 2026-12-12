import Link from "next/link";

const values = ["Passion", "Respect", "Bienveillance"];

export default function AboutPreview() {
  return (
    <section
      aria-labelledby="about-preview-title"
      className="bg-brand-white px-page"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-5 lg:grid-cols-2 lg:items-center lg:gap-x-12 lg:gap-y-4">
        <h2
          id="about-preview-title"
          className="text-center text-[clamp(1.1rem,5.5vw,2rem)] leading-tight font-bold whitespace-nowrap text-brand-orange lg:col-start-2 lg:row-start-1 lg:self-start lg:text-left lg:text-[clamp(1.75rem,2.8vw,2.5rem)]"
        >
          Alex, votre accompagnante
        </h2>

        <div className="relative isolate mx-auto grid aspect-[4/3] w-full max-w-lg place-items-center lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:mx-0">
          <span
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 z-0 h-[96%] w-[96%] -rotate-3 rounded-[44%_56%_52%_48%] bg-brand-cyan"
          />
          <div
            role="img"
            aria-label="Emplacement réservé à la future photographie d’Alex"
            className="relative z-10 grid size-full place-items-center rounded-[2rem] border border-dashed border-brand-anthracite/30 bg-[#E7EAED] p-4 text-center"
          >
            <span
              aria-hidden="true"
              className="max-w-32 text-sm font-semibold text-brand-anthracite"
            >
              Photo d’Alex à venir
            </span>
          </div>
        </div>

        <p className="text-base leading-relaxed text-brand-anthracite lg:col-start-2 lg:row-start-2">
          Comportementaliste et éducatrice, je vous propose un accompagnement
          personnalisé, bienveillant et respectueux des besoins de votre chien
          et de votre relation.
        </p>

        <ul className="flex flex-nowrap items-center justify-center gap-1 sm:gap-2 lg:col-start-2 lg:row-start-3 lg:justify-start">
          {values.map((value) => (
            <li
              key={value}
              className="rounded-full bg-brand-cyan/10 px-2 py-2 text-sm leading-none font-bold whitespace-nowrap text-brand-cyan-strong sm:px-3"
            >
              {value}
            </li>
          ))}
        </ul>

        <div className="flex justify-center lg:col-start-2 lg:row-start-4 lg:justify-start">
          <Link
            href="/a-propos"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-orange px-4 py-2 text-sm font-bold text-brand-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong"
          >
            En savoir plus sur mon parcours
          </Link>
        </div>
      </div>
    </section>
  );
}
