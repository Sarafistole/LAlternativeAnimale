import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ContactCta from "@/components/ui/ContactCta";

export const metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas ou a été déplacée.",
};

export default function NotFound() {
  return (
    <>
      <Header currentPath="" />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="not-found-title"
          className="mx-auto w-full max-w-3xl text-center"
        >
          <p
            aria-hidden="true"
            className="text-[clamp(5rem,20vw,10rem)] leading-none font-bold text-brand-cyan"
          >
            404
          </p>
          <div
            aria-hidden="true"
            className="mx-auto my-6 grid size-16 place-items-center rounded-full bg-brand-orange text-3xl"
          >
            🐾
          </div>
          <h1
            id="not-found-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Oups, cette page a pris la poudre d&apos;escampette !
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-anthracite">
            La page que vous recherchez est introuvable. Pas d&apos;inquiétude,
            vous pouvez retrouver votre chemin en revenant à l&apos;accueil ou
            en découvrant nos prestations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ContactCta href="/" size="base">
              Retour à l&apos;accueil
            </ContactCta>
            <ContactCta
              href="/prestations"
              variant="secondary"
              size="base"
              textTone="anthracite"
            >
              Voir les prestations
            </ContactCta>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
