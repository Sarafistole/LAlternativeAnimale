import ContactBanner from "@/components/sections/home/ContactBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ContactCta from "@/components/ui/ContactCta";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { getCommercialDisplay } from "@/content/prestations";

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 size-5 shrink-0 text-brand-cyan"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export default function PrestationDetailPage({ prestation }) {
  const { detail } = prestation;
  const commercial = getCommercialDisplay(prestation);
  const concretePoints = detail.concretePoints ?? prestation.tariffHighlights;

  const practicalDetails = [
    {
      title: commercial.duration.value,
      description: detail.durationDescription,
      note: commercial.duration.note,
    },
    { title: "Lieu", description: detail.location },
    {
      title: "Pour qui ?",
      description: detail.audience,
    },
  ];

  return (
    <>
      <Header currentPath="/prestations" />
      <main className="flex flex-1 flex-col">
        <section
          aria-labelledby="prestation-detail-title"
          className="bg-brand-anthracite px-page py-section text-brand-white"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="mb-3 text-sm font-bold text-brand-cyan">
                Prestation
              </p>
              <h1
                id="prestation-detail-title"
                className="text-display font-bold break-words"
              >
                {prestation.title}
              </h1>
              {detail.preparationNote && (
                <div className="mt-5 max-w-xl rounded-2xl bg-brand-white/10 px-4 py-3">
                  <p className="font-bold">Contenu en préparation</p>
                  <p className="mt-1 text-sm leading-relaxed text-brand-white/80">
                    {detail.preparationNote}
                  </p>
                </div>
              )}
              <p className="mt-5 max-w-2xl leading-relaxed">
                {detail.heroDescription}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ContactCta href="/contact">
                  {prestation.slug === "bilan-comportemental"
                    ? "Demander un bilan"
                    : "Me contacter"}
                </ContactCta>
                <ContactCta href="/tarifs" variant="secondary" size="base">
                  Voir les tarifs
                </ContactCta>
              </div>
            </div>
            <PhotoPlaceholder className="aspect-[16/10] min-h-64" />
          </div>
        </section>

        <section
          aria-labelledby="prestation-overview-title"
          className="px-page py-section"
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(16rem,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
            <PhotoPlaceholder className="aspect-[4/3] max-w-lg" />
            <div>
              <h2
                id="prestation-overview-title"
                className="text-heading font-bold text-brand-orange-strong"
              >
                {detail.overviewTitle}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-brand-anthracite">
                {detail.overviewDescription}
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="prestation-points-title"
          className="px-page py-section"
        >
          <h2 id="prestation-points-title" className="sr-only">
            Points clés de {prestation.title}
          </h2>
          <ul className="mx-auto max-w-3xl space-y-4">
            {concretePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-brand-anthracite"
              >
                <CheckIcon />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="practical-info-title"
          className="bg-brand-cyan/5 px-page py-section"
        >
          <div className="mx-auto max-w-7xl">
            <h2
              id="practical-info-title"
              className="mb-8 text-center text-heading font-bold text-brand-orange-strong"
            >
              Informations pratiques
            </h2>
            <ul className="grid gap-5 md:grid-cols-3">
              {practicalDetails.map((item) => (
                <li
                  key={item.title}
                  className="rounded-3xl bg-brand-cyan/10 p-6 text-center"
                >
                  <h3 className="text-subheading font-bold text-brand-orange-strong">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-brand-anthracite">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-2 text-sm leading-relaxed text-brand-anthracite/80">
                      {item.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactBanner
          title="Prêt(e) à faire le point sur votre situation ?"
          description="Échangeons ensemble pour discuter de vos questions et envisager l'accompagnement le plus adapté à vos besoins."
          primaryLabel="Me contacter"
          photoPosition="right"
        />
      </main>
      <Footer />
    </>
  );
}
