import ContactCta from "@/components/ui/ContactCta";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

const values = [
  {
    title: "Comprendre avant d'agir",
    description:
      "Prendre le temps d'observer, d'écouter et de comprendre les comportements de chaque chien.",
  },
  {
    title: "Respecter chaque individu",
    description:
      "Adapter les apprentissages à la personnalité, aux besoins et au rythme du chien, sans recourir à des méthodes douloureuses.",
  },
  {
    title: "Avancer ensemble",
    description:
      "Donner aux humains des clés concrètes pour accompagner leur compagnon au quotidien et renforcer leur relation.",
  },
];

export default function AboutPreview() {
  return (
    <section
      aria-labelledby="about-preview-title"
      className="bg-brand-white px-page"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-5 lg:grid-cols-2 lg:items-center lg:gap-x-12 lg:gap-y-4">
        <h2
          id="about-preview-title"
          className="text-center text-[clamp(1.1rem,5.5vw,2rem)] leading-tight font-bold text-brand-orange lg:col-start-2 lg:row-start-1 lg:self-start lg:text-left lg:text-[clamp(1.75rem,2.8vw,2.5rem)]"
        >
          Une passion née d&apos;une rencontre
        </h2>

        <div className="relative isolate mx-auto grid aspect-[4/3] w-full max-w-lg place-items-center lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:mx-0">
          <span
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 z-0 h-[96%] w-[96%] -rotate-3 rounded-[44%_56%_52%_48%] bg-brand-cyan"
          />
          <PhotoPlaceholder className="relative z-10 size-full" />
        </div>

        <p className="text-base leading-relaxed text-brand-anthracite lg:col-start-2 lg:row-start-2">
          Je suis Alexandra, fondatrice de L&apos;Alternative Animale. Mon
          parcours auprès des animaux, et plus particulièrement l&apos;histoire
          que j&apos;ai partagée avec mon chien Buck, m&apos;a appris une chose
          essentielle : derrière un comportement difficile se trouve souvent un
          besoin que nous n&apos;avons pas encore compris. Aujourd&apos;hui, je
          souhaite transmettre cette approche aux humains qui veulent mieux
          comprendre leur chien et construire avec lui une relation plus
          sereine.
        </p>

        <ul className="grid gap-3 sm:grid-cols-3 lg:col-start-2 lg:row-start-3 lg:grid-cols-1">
          {values.map(({ title, description }) => (
            <li key={title} className="rounded-2xl bg-brand-cyan/10 p-3">
              <h3 className="text-sm font-bold text-brand-cyan-strong">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-brand-anthracite">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <div className="flex justify-center lg:col-start-2 lg:row-start-4 lg:justify-start">
          <ContactCta href="/a-propos" size="compact">
            En savoir plus sur mon parcours
          </ContactCta>
        </div>
      </div>
    </section>
  );
}
