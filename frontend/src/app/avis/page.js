import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "Avis",
  description: "La page des avis de L'Alternative Animale est en préparation.",
};

export default function AvisPage() {
  return (
    <>
      <Header currentPath="/avis" />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="avis-page-title"
          className="mx-auto w-full max-w-3xl text-center"
        >
          <h1
            id="avis-page-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Avis
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-anthracite">
            Cette page est en préparation. Aucun avis n&apos;est publié ici pour
            le moment.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
