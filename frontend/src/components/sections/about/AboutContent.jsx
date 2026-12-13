import ContactBanner from "@/components/sections/home/ContactBanner";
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

export default function AboutContent() {
  return (
    <>
      <section
        aria-labelledby="about-page-title"
        className="px-page py-section"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="mx-auto w-full max-w-xl">
            <PhotoPlaceholder className="aspect-[4/3]" />
          </div>
          <div>
            <p className="mb-3 text-sm font-bold tracking-wide text-brand-cyan-strong">
              À propos
            </p>
            <h1
              id="about-page-title"
              className="text-display font-bold text-brand-anthracite"
            >
              Alexandra, à vos côtés pour mieux comprendre votre chien
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-brand-anthracite">
              Je suis Alexandra, fondatrice de L&apos;Alternative Animale. Mon
              parcours professionnel et mes formations dans le domaine animalier
              m&apos;ont permis de développer une expérience auprès de
              différentes espèces, notamment les chevaux et les chiens.
              Aujourd&apos;hui, je mets cette expérience au service des duos
              humain-chien, avec une approche fondée sur l&apos;écoute,
              l&apos;observation et la compréhension des comportements. Parce
              que les connaissances et les pratiques évoluent, je continue
              également à me former et à approfondir mes compétences.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="buck-story-title"
        className="bg-brand-cyan/10 px-page py-section"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <div>
            <h2
              id="buck-story-title"
              className="text-heading font-bold text-brand-anthracite"
            >
              Mon histoire avec Buck
            </h2>
            <p className="mt-5 leading-relaxed text-brand-anthracite">
              En 2017, j&apos;ai adopté Buck, un chien croisé molosse recueilli
              en refuge. Très vite, notre quotidien a été marqué par ses
              difficultés à rester seul.
            </p>
            <p className="mt-4 leading-relaxed text-brand-anthracite">
              Comme beaucoup de propriétaires, j&apos;ai cherché des solutions,
              rencontré différents professionnels et surtout, j&apos;ai appris à
              regarder les choses autrement.
            </p>
            <p className="mt-4 leading-relaxed text-brand-anthracite">
              Cette expérience m&apos;a amenée à approfondir mes connaissances,
              à mieux comprendre ses besoins et ses émotions, et à développer
              une approche plus globale du comportement canin.
            </p>
            <p className="mt-4 leading-relaxed font-semibold text-brand-anthracite">
              À la disparition de Buck, j&apos;ai choisi de mettre tout ce
              qu&apos;il m&apos;avait appris au service d&apos;autres duos, en
              créant L&apos;Alternative Animale.
            </p>
          </div>
          <PhotoPlaceholder className="mx-auto aspect-[4/3] max-w-lg" />
        </div>
      </section>

      <section
        aria-labelledby="philosophy-title"
        className="px-page py-section"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p
            aria-hidden="true"
            className="text-7xl leading-none font-bold text-brand-cyan"
          >
            “
          </p>
          <h2
            id="philosophy-title"
            className="text-heading font-bold text-brand-cyan-strong"
          >
            Apprendre à se comprendre, plutôt qu&apos;à simplement obéir.
          </h2>
          <p className="mt-5 leading-relaxed text-brand-anthracite">
            Pour moi, l&apos;éducation consiste avant tout à comprendre la
            manière de communiquer de chaque chien, ses émotions, ses besoins et
            l&apos;environnement dans lequel il évolue.
          </p>
          <p className="mt-3 leading-relaxed text-brand-anthracite">
            Mon rôle est de vous aider à mieux lire ses comportements et à
            construire une relation de confiance, dans le respect et la
            bienveillance.
          </p>
        </div>
      </section>

      <section aria-labelledby="values-title" className="px-page py-section">
        <div className="mx-auto max-w-7xl">
          <h2
            id="values-title"
            className="text-center text-heading font-bold text-brand-anthracite"
          >
            Mes valeurs
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <li
                key={value.title}
                className="rounded-2xl bg-brand-cyan/10 p-6"
              >
                <h3 className="text-subheading font-bold text-brand-cyan-strong">
                  {value.title}
                </h3>
                <p className="mt-3 leading-relaxed text-brand-anthracite">
                  {value.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBanner
        title="Envie de découvrir les accompagnements ?"
        description="Découvrez les prestations et les différents accompagnements proposés pour vous aider, vous et votre chien, à avancer ensemble."
        primaryLabel="Découvrir les prestations"
        primaryHref="/prestations"
        photoPosition="right"
        titleClassName="text-brand-orange-strong"
      />
    </>
  );
}
