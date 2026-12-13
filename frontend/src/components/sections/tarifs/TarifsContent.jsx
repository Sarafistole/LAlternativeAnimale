import Link from "next/link";
import ContactBanner from "@/components/sections/home/ContactBanner";
import ContactCta from "@/components/ui/ContactCta";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { getTariffCardDisplay, prestationsList } from "@/content/prestations";

const questions = [
  {
    question: "Comment est établi le devis ?",
    answer:
      "Un premier échange permet de mieux comprendre votre situation, vos attentes et les besoins de votre chien. Les modalités et le tarif de l'accompagnement sont ensuite indiqués dans un devis personnalisé.",
  },
  {
    question: "Les tarifs sont-ils fixes ?",
    answer:
      "Les tarifs sont indicatifs. Un devis personnalisé est proposé après échange, en fonction de l'accompagnement envisagé.",
  },
  {
    question: "Comment savoir quel accompagnement me convient ?",
    answer:
      "Vous pouvez commencer par me contacter pour présenter votre situation. Nous prendrons le temps d'échanger sur vos besoins et de voir quelle prestation pourrait vous correspondre.",
  },
];

const tariffCardTitles = {
  "forfait-education": "Education classique",
  "forfait-reeducation-comportementale": "Rééducation comportementale",
  "forfait-accompagnement-solitude":
    "Accompagnement des difficultés liées à la solitude",
};

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0 text-brand-orange transition-transform group-open:rotate-180 motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function TarifsContent() {
  return (
    <>
      <section
        aria-labelledby="tarifs-page-title"
        className="bg-brand-anthracite px-page py-section text-brand-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.9fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="mb-3 text-sm font-bold tracking-wide text-brand-cyan">
              Tarifs
            </p>
            <h1
              id="tarifs-page-title"
              className="text-display font-bold break-words"
            >
              Des tarifs transparents et adaptés à vos besoins
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">
              Retrouvez la grille indicative des tarifs de mes prestations.
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">
              Chaque accompagnement est adapté à votre chien, à votre quotidien
              et à vos besoins.
            </p>
            <p className="mt-5 max-w-2xl rounded-2xl border border-brand-cyan/40 bg-brand-white/10 p-4 leading-relaxed">
              Ces tarifs sont indicatifs, sous réserve d&apos;un devis
              personnalisé au plus proche de vos besoins et de vos contraintes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ContactCta>Me contacter</ContactCta>
            </div>
          </div>
          <PhotoPlaceholder className="mx-auto aspect-[4/3] max-w-2xl" />
        </div>
      </section>

      <section
        id="tarifs-offres"
        aria-labelledby="tarifs-offres-title"
        className="bg-brand-white px-page py-section"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="tarifs-offres-title"
            className="mb-8 text-center text-heading font-bold text-brand-anthracite"
          >
            Les offres
          </h2>
          <ul className="grid grid-cols-1 gap-x-5 md:grid-cols-2 xl:grid-cols-4">
            {prestationsList.map((prestation) => {
              const commercial = getTariffCardDisplay(prestation);
              const isSingleAppointment =
                prestation.slug === "bilan-comportemental";
              const totalLine =
                isSingleAppointment && commercial.unitPrice
                  ? "Séance de 1 heure"
                  : commercial.totalLine;
              const cardTitle =
                tariffCardTitles[prestation.slug] ?? prestation.title;

              return (
                <li
                  key={prestation.slug}
                  className="row-span-12 grid min-w-0 grid-rows-subgrid"
                >
                  <Link
                    href={`/prestations/${prestation.slug}`}
                    className="group row-span-11 grid min-w-0 grid-rows-subgrid rounded-3xl border border-transparent bg-brand-cyan/10 p-5 transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none md:p-6"
                  >
                    <h3
                      data-tariff-row="title"
                      className="flex min-w-0 items-center justify-center py-3 text-center text-lg leading-snug font-bold break-words text-brand-cyan xl:text-xl"
                    >
                      {cardTitle}
                    </h3>
                    <div
                      aria-hidden="true"
                      data-tariff-row="first-separator"
                      className="my-4 h-px w-full bg-brand-cyan/30"
                    />
                    <p
                      data-tariff-row="unit-price"
                      className="flex items-baseline justify-center gap-1 py-2 text-center text-brand-anthracite"
                    >
                      {commercial.unitPrice ? (
                        <>
                          <span
                            data-tariff-part="unit-price-value"
                            className="text-3xl font-bold sm:text-4xl"
                          >
                            {commercial.unitPrice}
                          </span>
                          <span
                            className={
                              isSingleAppointment
                                ? "text-sm font-normal"
                                : "text-base font-normal"
                            }
                          >
                            {isSingleAppointment ? "HT" : "HT /séance"}
                          </span>
                        </>
                      ) : (
                        <span
                          data-tariff-part="unit-price-value"
                          className="text-xl font-bold"
                        >
                          {commercial.priceLabel}
                        </span>
                      )}
                    </p>
                    <p
                      data-tariff-row="total"
                      className="py-2 text-center text-[15px] leading-relaxed text-brand-anthracite"
                    >
                      {totalLine}
                    </p>
                    <div
                      aria-hidden="true"
                      data-tariff-row="second-separator"
                      className="my-4 h-px w-full bg-brand-cyan/30"
                    />
                    <p
                      data-tariff-row="formula-title"
                      className="py-3 text-center text-lg font-bold text-brand-anthracite"
                    >
                      Dans cette formule
                    </p>
                    {prestation.tariffCardDescriptions.map(
                      (description, index) => (
                        <p
                          key={description}
                          data-tariff-row={`description-${index + 1}`}
                          className="min-w-0 py-1.5 text-center text-[15px] leading-relaxed text-brand-anthracite"
                        >
                          {description}
                        </p>
                      ),
                    )}
                    <div
                      aria-hidden="true"
                      data-tariff-row="final-separator"
                      className="my-4 h-px w-full bg-brand-cyan/30"
                    />
                    <span
                      data-tariff-row="link"
                      className="flex min-h-12 items-center justify-center py-3 text-center text-base font-bold text-brand-cyan-strong group-hover:underline group-focus-visible:underline"
                    >
                      Découvrir la prestation
                    </span>
                  </Link>
                  <div aria-hidden="true" className="row-start-12 min-h-5" />
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-center text-brand-anthracite">
            Tarifs indicatifs, sous réserve du devis personnalisé.
          </p>
        </div>
      </section>

      <section
        id="tarifs-faq"
        aria-labelledby="tarifs-faq-title"
        className="bg-brand-cyan/10 px-page py-section"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] lg:gap-12">
          <h2
            id="tarifs-faq-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Questions fréquentes
          </h2>
          <div className="space-y-3">
            {questions.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl bg-brand-white px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-brand-orange marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronIcon />
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-brand-anthracite">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner
        title="Vous avez des questions ? Contactez-moi !"
        description="Échangeons sur votre situation et vos besoins afin d'envisager un accompagnement adapté à vous et à votre chien."
        primaryLabel="Me contacter"
        photoPosition="left"
      />
    </>
  );
}
