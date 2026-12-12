import demoTestimonials from "@/content/testimonials.demo";
import publishedTestimonials from "@/content/testimonials";
import TestimonialsCarousel from "./TestimonialsCarousel";

export default function TestimonialsPreview() {
  const isDevelopment = process.env.NODE_ENV === "development";
  const testimonials = isDevelopment
    ? [...publishedTestimonials, ...demoTestimonials]
    : publishedTestimonials;

  if (
    !isDevelopment &&
    testimonials.some((testimonial) => testimonial.isDemo)
  ) {
    throw new Error(
      "Les témoignages de démonstration ne peuvent pas être publiés.",
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-title"
      className="bg-brand-white px-page"
    >
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-brand-cyan/10 px-0.5 py-10 sm:rounded-[2.5rem] sm:px-8 sm:py-12">
        <div className="mx-auto mb-6 flex max-w-3xl flex-col items-center gap-3 text-center sm:mb-8">
          <svg
            aria-hidden="true"
            className="size-9 text-brand-cyan"
            fill="currentColor"
            viewBox="0 0 40 40"
          >
            <path d="M17.4 8.5v13.2c0 5.2-3.1 8.4-8.8 9.8l-1.1-3.3c3.4-1.1 5-2.6 5.3-5.3H7.2V8.5h10.2Zm16 0v13.2c0 5.2-3.1 8.4-8.8 9.8l-1.1-3.3c3.4-1.1 5-2.6 5.3-5.3h-5.6V8.5h10.2Z" />
          </svg>
          <h2
            id="testimonials-title"
            className="text-heading font-bold text-brand-anthracite"
          >
            Ils témoignent de leur expérience
          </h2>
        </div>

        <TestimonialsCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}
