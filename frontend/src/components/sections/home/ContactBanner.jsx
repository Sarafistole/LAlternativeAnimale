import ContactCta from "@/components/ui/ContactCta";

export default function ContactBanner() {
  return (
    <section
      aria-labelledby="contact-banner-title"
      className="bg-brand-white px-page"
    >
      <div className="flex w-full flex-col items-center gap-4 bg-brand-cyan/10 px-6 py-8 text-center sm:px-8 sm:py-10 lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-2xl">
          <h2
            id="contact-banner-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Parlons des besoins de votre chien
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-anthracite">
            Un accompagnement adapté commence par un échange autour de votre
            situation.
          </p>
        </div>
        <ContactCta>Nous contacter</ContactCta>
      </div>
    </section>
  );
}
