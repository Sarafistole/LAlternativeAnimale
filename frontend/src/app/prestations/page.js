import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "Prestations",
  description:
    "Les informations sur les prestations de L'Alternative Animale seront publiées après validation.",
};

export default function PrestationsPage() {
  return (
    <>
      <Header currentPath="/prestations" />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="prestations-page-title"
          className="mx-auto w-full max-w-3xl text-center"
        >
          <h1
            id="prestations-page-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Prestations
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-anthracite">
            Les informations sur les prestations seront publiées après
            validation.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
