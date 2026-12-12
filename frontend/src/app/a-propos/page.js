import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "À propos",
  description:
    "La présentation de L'Alternative Animale sera complétée après validation de son contenu.",
};

export default function AProposPage() {
  return (
    <>
      <Header currentPath="/a-propos" />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="a-propos-page-title"
          className="mx-auto w-full max-w-3xl text-center"
        >
          <h1
            id="a-propos-page-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            À propos
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-anthracite">
            La présentation de L&apos;Alternative Animale sera complétée après
            validation de son contenu.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
