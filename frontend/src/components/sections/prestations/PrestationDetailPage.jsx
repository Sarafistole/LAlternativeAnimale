import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const primaryLinkClassName =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-brand-orange px-5 py-2.5 font-bold text-brand-anthracite transition-colors hover:bg-brand-orange-strong hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none";
const secondaryLinkClassName =
  "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-brand-cyan px-5 py-2.5 font-bold text-brand-anthracite transition-colors hover:bg-brand-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong motion-reduce:transition-none";

export default function PrestationDetailPage({ prestation }) {
  return (
    <>
      <Header currentPath="/prestations" />
      <main className="flex flex-1 items-center px-page py-section">
        <section
          aria-labelledby="prestation-detail-title"
          className="mx-auto w-full max-w-4xl rounded-3xl border border-brand-anthracite/10 bg-brand-cyan/5 px-6 py-10 text-center sm:px-10 sm:py-14"
        >
          <p className="mx-auto mb-5 inline-flex rounded-full bg-brand-orange px-4 py-2 font-bold text-brand-anthracite">
            En construction
          </p>
          <h1
            id="prestation-detail-title"
            className="text-heading font-bold break-words text-brand-anthracite"
          >
            {prestation.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-brand-anthracite">
            Cette page est en cours de préparation. Nous y présenterons
            prochainement le détail de cet accompagnement. En attendant, vous
            pouvez consulter l&apos;ensemble de nos prestations ou nous
            contacter pour échanger sur votre situation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/prestations" className={secondaryLinkClassName}>
              Retour aux prestations
            </Link>
            <Link href="/contact" className={primaryLinkClassName}>
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
