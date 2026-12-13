import ContactCta from "@/components/ui/ContactCta";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

export default function ContactBanner({
  title = "Parlons des besoins de votre chien",
  description = "Un accompagnement adapté commence par un échange autour de votre situation.",
  primaryLabel = "Me contacter",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  photoPosition,
  titleClassName = "text-brand-anthracite",
}) {
  const hasPhoto = photoPosition === "left" || photoPosition === "right";
  const actions = (
    <>
      <ContactCta href={primaryHref}>{primaryLabel}</ContactCta>
      {secondaryLabel && (
        <ContactCta href={secondaryHref} variant="secondary" size="base">
          {secondaryLabel}
        </ContactCta>
      )}
    </>
  );

  if (hasPhoto) {
    const photo = <PhotoPlaceholder className="aspect-[4/3] h-full min-h-56" />;

    return (
      <section
        aria-labelledby="contact-banner-title"
        className="bg-brand-white px-page py-section"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch rounded-3xl bg-brand-cyan/10 lg:grid-cols-2">
          {photoPosition === "left" && photo}
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
            <h2
              id="contact-banner-title"
              className={`text-heading font-bold ${titleClassName}`}
            >
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-anthracite">
              {description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
          </div>
          {photoPosition === "right" && photo}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="contact-banner-title"
      className="bg-brand-white px-page"
    >
      <div className="flex w-full flex-col items-center gap-4 bg-brand-cyan/10 px-6 py-8 text-center sm:px-8 sm:py-10 lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-2xl">
          <h2
            id="contact-banner-title"
            className={`text-heading font-bold ${titleClassName}`}
          >
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-anthracite">
            {description}
          </p>
        </div>
        {actions}
      </div>
    </section>
  );
}
