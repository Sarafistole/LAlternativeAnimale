import Link from "next/link";
import ContactBanner from "@/components/sections/home/ContactBanner";
import ContactCta from "@/components/ui/ContactCta";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { prestationsList } from "@/content/prestations";

const steps = [
  {
    title: "Échange & bilan",
    description:
      "Nous prenons le temps de comprendre votre chien, son environnement, votre quotidien et les difficultés rencontrées.",
  },
  {
    title: "Plan d'accompagnement",
    description:
      "Nous définissons ensemble des objectifs réalistes et des pistes de travail adaptées à votre duo.",
  },
  {
    title: "Mise en pratique & suivi",
    description:
      "Nous avançons progressivement, avec des apprentissages concrets à mettre en pratique dans les situations de votre quotidien.",
  },
];

const benefits = [
  {
    title: "Une approche globale",
    description:
      "Pour comprendre votre chien, son environnement et la relation que vous construisez ensemble.",
  },
  {
    title: "Un accompagnement sur mesure",
    description:
      "Des objectifs et des apprentissages pensés pour votre duo, votre rythme et votre quotidien.",
  },
  {
    title: "Plus de sérénité au quotidien",
    description:
      "Des clés concrètes pour mieux communiquer, traverser les difficultés et avancer ensemble.",
  },
];

export default function PrestationsContent() {
  return (
    <>
      <section
        aria-labelledby="prestations-page-title"
        className="bg-brand-anthracite px-page py-section text-brand-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="mb-4 text-sm font-bold text-brand-cyan">
              Accompagnement canin dans le Vallespir, les Albères et les Aspres
            </p>
            <h1 id="prestations-page-title" className="text-display font-bold">
              Prestations
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">
              Chaque chien a son histoire, sa personnalité et ses besoins.
              Éducation, difficultés comportementales ou questionnements sur
              votre relation : L&apos;Alternative Animale vous accompagne pour
              mieux comprendre votre compagnon et avancer ensemble au quotidien.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ContactCta>Me contacter</ContactCta>
              <ContactCta href="/tarifs" variant="secondary" size="base">
                Voir les tarifs
              </ContactCta>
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
              const accentColor =
                index % 2 === 0
                  ? "border-l-brand-cyan text-brand-cyan"
                  : "border-l-brand-orange text-brand-orange";

              return (
                <li key={prestation.slug}>
                  <Link
                    href={`/prestations/${prestation.slug}`}
                    className={`group block rounded-3xl border border-l-4 border-brand-anthracite/10 bg-brand-white p-3 shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none ${accentColor}`}
                  >
                    <article className="grid min-w-0 items-stretch gap-5 md:grid-cols-[minmax(14rem,0.9fr)_minmax(0,1.1fr)] md:gap-7">
                      <PhotoPlaceholder className="aspect-[16/10] md:aspect-[4/3]" />
                      <div className="flex min-w-0 flex-col px-2 pb-3 md:h-full md:px-2 md:py-4">
                        <h3 className="text-subheading font-bold break-words transition-colors motion-reduce:transition-none">
                          {prestation.title}
                        </h3>
                        <p className="mt-3 leading-relaxed text-brand-anthracite">
                          {prestation.description}
                        </p>
                        <span className="mt-auto inline-flex min-h-11 items-center self-end pt-4 font-bold text-brand-anthracite underline-offset-4 group-hover:underline group-focus-visible:underline">
                          Découvrir cette prestation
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
          <ol className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col items-center rounded-3xl bg-brand-cyan/10 p-6 text-center"
              >
                <span
                  aria-hidden="true"
                  className="text-5xl leading-none font-bold text-brand-orange"
                >
                  {index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="my-4 h-px w-16 bg-brand-cyan"
                />
                <h3 className="text-subheading font-bold break-words text-brand-cyan-strong">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-brand-anthracite">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="benefits-title"
        className="bg-brand-cyan/5 px-page py-section"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:items-center lg:gap-12">
          <div>
            <h2
              id="benefits-title"
              className="mb-8 text-heading font-bold text-brand-anthracite"
            >
              Pourquoi choisir cet accompagnement ?
            </h2>
            <ul className="divide-y divide-brand-cyan/20">
              {benefits.map((benefit) => (
                <li key={benefit.title} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="text-subheading font-bold break-words text-brand-orange-strong">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-brand-anthracite">
                    {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <PhotoPlaceholder className="mx-auto aspect-[4/3] max-w-lg" />
        </div>
      </section>

      <ContactBanner
        title="Faites-vous accompagner"
        description="Échangeons sur votre chien, vos besoins et l'accompagnement qui pourrait vous convenir."
        photoPosition="left"
      />
    </>
  );
}
