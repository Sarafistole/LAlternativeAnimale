import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "Tarifs",
  description:
    "Les tarifs et modalités de L'Alternative Animale seront publiés après validation.",
};

export default function TarifsPage() {
  return (
    <>
      <Header currentPath="/tarifs" />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="tarifs-page-title"
          className="mx-auto w-full max-w-3xl text-center"
        >
          <h1
            id="tarifs-page-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Tarifs
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-anthracite">
            Les tarifs et modalités seront publiés après validation.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
