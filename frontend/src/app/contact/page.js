import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "Nous contacter | L'Alternative Animale",
  description:
    "Les informations de contact de L'Alternative Animale seront ajoutées ultérieurement.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="contact-page-title"
          className="mx-auto w-full max-w-3xl text-center"
        >
          <h1
            id="contact-page-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Nous contacter
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-anthracite">
            Les informations de contact seront ajoutées ultérieurement.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
