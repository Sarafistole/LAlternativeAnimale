import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { prestationsList } from "@/content/prestations";

const steps = [
  {
    title: "Échange & bilan",
    description:
      "Nous faisons le point sur votre situation, vos besoins et ceux de votre chien.",
    icon: "conversation",
  },
  {
    title: "Plan d'accompagnement",
    description:
      "Nous définissons ensemble des objectifs clairs et un accompagnement adapté.",
    icon: "document",
  },
  {
    title: "Mise en pratique & suivi",
    description:
      "Des séances concrètes, des outils personnalisés et un suivi pour avancer à votre rythme.",
    icon: "paw",
  },
];

const benefits = [
  {
    title: "Une approche globale",
    description:
      "Qui prend en compte votre chien, son fonctionnement et votre relation, pour des progrès durables.",
    icon: "paw",
  },
  {
    title: "Un accompagnement sur mesure",
    description:
      "Adapté à votre duo, à vos besoins, à votre rythme et à votre quotidien.",
    icon: "sprout",
  },
  {
    title: "Plus de sérénité au quotidien",
    description:
      "Pour mieux vivre ensemble, faire face aux défis et profiter pleinement de la compagnie de votre chien.",
    icon: "connection",
  },
];

const iconShapes = {
  conversation: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3v-3.1A2.5 2.5 0 0 1 4 12.5z" />
      <path d="M8 8h8M8 11h5" />
    </>
  ),
  document: (
    <>
      <path d="M7 3.5h7l4 4V20H7a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2z" />
      <path d="M14 3.5V8h4M8 12h7M8 15h4l1.5 1.5L17 13" />
    </>
  ),
  paw: (
    <>
      <ellipse cx="12" cy="15.5" rx="4.3" ry="3.3" />
      <ellipse cx="5.8" cy="10" rx="1.6" ry="2.1" />
      <ellipse cx="10" cy="7" rx="1.6" ry="2.1" />
      <ellipse cx="14.8" cy="7" rx="1.6" ry="2.1" />
      <ellipse cx="18.2" cy="10" rx="1.6" ry="2.1" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 20v-8" />
      <path d="M12 13c-5.5 0-7.5-2.7-7.5-7 5.1 0 7.5 2.1 7.5 7zM12 10c0-4.1 2.1-6.5 7.5-6.5 0 4.6-2.2 6.5-7.5 6.5z" />
    </>
  ),
  connection: (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M3.5 19v-1.5A4.5 4.5 0 0 1 8 13h1M20.5 19v-1.5A4.5 4.5 0 0 0 16 13h-1" />
      <path d="m10 17 1.5 1.5L15 15" />
    </>
  ),
};

function FeatureIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="size-8"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconShapes[name]}
    </svg>
  );
}

const primaryLinkClassName =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-brand-orange px-5 py-2.5 font-bold text-brand-anthracite transition-colors hover:bg-brand-orange-strong hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none";
const secondaryLinkClassName =
  "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-brand-cyan px-5 py-2.5 font-bold text-brand-anthracite transition-colors hover:bg-brand-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none";

export default function PrestationsContent() {
  return (
    <>
      <section
        aria-labelledby="prestations-page-title"
        className="px-page py-section"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-brand-cyan/10 px-4 py-2 text-sm font-bold text-brand-cyan-strong">
              Accompagnement canin dans le Vallespir et les Albères
            </p>
            <h1
              id="prestations-page-title"
              className="text-display font-bold text-brand-anthracite"
            >
              Prestations
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-anthracite">
              Un accompagnement éducatif et comportemental bienveillant, pour
              les chiens et leurs humains.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className={primaryLinkClassName}>
                Nous contacter
              </Link>
              <Link href="/tarifs" className={secondaryLinkClassName}>
                Tarifs
              </Link>
            </div>
          </div>
          <PhotoPlaceholder className="mx-auto max-w-2xl" />
        </div>
      </section>

      <section
        aria-labelledby="services-list-title"
        className="bg-brand-cyan/5 px-page py-section"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="services-list-title"
            className="mb-8 text-center text-heading font-bold text-brand-anthracite"
          >
            Nos prestations d&apos;accompagnement
          </h2>
          <ul className="space-y-5">
            {prestationsList.map((prestation, index) => {
              const accentClass =
                index % 2 === 0
                  ? "border-l-brand-cyan"
                  : "border-l-brand-orange";

              return (
                <li key={prestation.slug}>
                  <Link
                    href={`/prestations/${prestation.slug}`}
                    className={`group block rounded-3xl border border-l-4 border-brand-anthracite/10 bg-brand-white p-3 shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none ${accentClass}`}
                  >
                    <article className="grid min-w-0 items-center gap-5 md:grid-cols-[minmax(14rem,0.9fr)_minmax(0,1.1fr)] md:gap-7">
                      <PhotoPlaceholder className="aspect-[16/10] rounded-2xl md:aspect-[4/3]" />
                      <div className="min-w-0 px-2 pb-3 md:px-2 md:py-4">
                        <h3 className="text-subheading font-bold break-words text-brand-anthracite transition-colors group-hover:text-brand-cyan-strong motion-reduce:transition-none">
                          {prestation.title}
                        </h3>
                        <p className="mt-3 leading-relaxed text-brand-anthracite">
                          {prestation.description}
                        </p>
                        <span className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-brand-cyan-strong">
                          Découvrir cette prestation
                          <span aria-hidden="true">→</span>
                        </span>
                      </div>
                    </article>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-title" className="px-page py-section">
        <div className="mx-auto max-w-7xl">
          <h2
            id="process-title"
            className="mb-10 text-center text-heading font-bold text-brand-anthracite"
          >
            Comment se déroule l&apos;accompagnement ?
          </h2>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                <div className="relative mx-auto mb-5 grid size-20 place-items-center rounded-full bg-brand-cyan/10 text-brand-cyan-strong">
                  <FeatureIcon name={step.icon} />
                  <span className="absolute -top-1 -right-1 grid size-8 place-items-center rounded-full bg-brand-orange font-bold text-brand-anthracite">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-subheading font-bold break-words text-brand-anthracite">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-sm leading-relaxed text-brand-anthracite">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -right-8 hidden text-brand-cyan-strong md:block"
                  >
                    <svg
                      className="size-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M4 12h15m-5-5 5 5-5 5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="benefits-title"
        className="bg-brand-cyan/5 px-page py-section"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="benefits-title"
            className="mb-8 text-center text-heading font-bold text-brand-anthracite"
          >
            Pourquoi choisir cet accompagnement ?
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="rounded-3xl bg-brand-cyan/10 p-6 text-center"
              >
                <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-brand-white text-brand-cyan-strong">
                  <FeatureIcon name={benefit.icon} />
                </div>
                <h3 className="text-subheading font-bold break-words text-brand-anthracite">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-relaxed text-brand-anthracite">
                  {benefit.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="contact-banner-title"
        className="px-page py-section"
      >
        <div className="mx-auto grid max-w-7xl items-stretch overflow-hidden rounded-3xl lg:grid-cols-2">
          <PhotoPlaceholder className="aspect-auto h-full min-h-56 rounded-none" />
          <div className="flex flex-col items-center justify-center bg-brand-cyan px-6 py-10 text-center sm:px-10 lg:items-start lg:text-left">
            <h2
              id="contact-banner-title"
              className="text-heading font-bold text-brand-anthracite"
            >
              Prêt(e) à vous faire accompagner ?
            </h2>
            <Link href="/contact" className={`${primaryLinkClassName} mt-6`}>
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
