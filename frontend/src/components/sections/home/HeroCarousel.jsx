"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import ContactCta from "@/components/ui/ContactCta";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => {
    mediaQuery.removeEventListener("change", onChange);
  };
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

export default function HeroCarousel({ slides }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  useEffect(() => {
    if (!emblaApi) return;

    const updateActiveIndex = () => {
      setActiveIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", updateActiveIndex);
    emblaApi.on("reInit", updateActiveIndex);
    updateActiveIndex();

    return () => {
      emblaApi.off("select", updateActiveIndex);
      emblaApi.off("reInit", updateActiveIndex);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev(prefersReducedMotion);
  }, [emblaApi, prefersReducedMotion]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext(prefersReducedMotion);
  }, [emblaApi, prefersReducedMotion]);

  const activeSlide = slides[activeIndex];
  const isOriginalSlide = activeSlide.variant === "original";
  const focusOutlineClass = isOriginalSlide
    ? "focus-visible:outline-brand-white"
    : "focus-visible:outline-brand-anthracite";

  return (
    <section
      aria-labelledby={`home-hero-title-${activeSlide.id}`}
      aria-roledescription="carrousel"
      className="relative isolate overflow-hidden"
      id="accueil"
      role="region"
    >
      <div
        aria-label="Diapositives de présentation"
        className="[touch-action:pan-y_pinch-zoom] overflow-hidden"
        id="hero-carousel-slides"
        ref={emblaRef}
      >
        <div className="flex items-stretch">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const isOriginal = slide.variant === "original";

            return (
              <article
                aria-hidden={!isActive}
                aria-label={`Diapositive ${index + 1} sur ${slides.length}`}
                aria-roledescription="diapositive"
                className={`relative flex min-h-[clamp(22rem,100vw,30rem)] min-w-0 shrink-0 grow-0 basis-full flex-col md:min-h-[clamp(28rem,55vw,34rem)] lg:min-h-[clamp(18rem,24vw,22rem)] ${
                  isOriginal
                    ? "bg-brand-anthracite text-brand-white"
                    : slide.variant === "cyan"
                      ? "bg-brand-cyan text-brand-anthracite"
                      : "bg-brand-white text-brand-anthracite"
                }`}
                inert={!isActive}
                key={slide.id}
                role="group"
              >
                {isOriginal && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-anthracite via-brand-anthracite to-brand-cyan-strong/40"
                  />
                )}
                <div
                  className={`relative mx-auto grid w-full flex-1 grid-cols-1 items-center px-page pt-section pb-24 lg:pt-6 ${
                    isOriginal
                      ? "lg:grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] lg:gap-x-8"
                      : ""
                  }`}
                >
                  <div
                    className={`mx-auto flex w-full max-w-2xl flex-col items-center text-center ${
                      isOriginal
                        ? "lg:col-start-2 lg:row-start-1 lg:mx-0 lg:items-start lg:text-left"
                        : "lg:items-start lg:text-left"
                    }`}
                  >
                    <h1
                      className={`text-subheading leading-tight font-bold sm:text-heading ${
                        isOriginal
                          ? "text-brand-white"
                          : "text-brand-anthracite"
                      }`}
                      id={`home-hero-title-${slide.id}`}
                    >
                      {slide.title}
                    </h1>
                    <p
                      className={`mt-4 max-w-sm text-sm leading-relaxed ${
                        isOriginal
                          ? "text-brand-white"
                          : "text-brand-anthracite"
                      } ${isOriginal ? "" : "mx-auto lg:mx-0"}`}
                    >
                      {slide.description}
                    </p>
                    <div
                      className={`mt-6 flex w-full justify-center ${
                        isOriginal
                          ? "lg:mt-4 lg:justify-start"
                          : "lg:justify-start"
                      }`}
                    >
                      <ContactCta href={slide.ctaHref}>
                        {slide.ctaLabel}
                      </ContactCta>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="group absolute inset-y-0 left-0 z-10 hidden w-16 [@media(hover:hover)_and_(pointer:fine)_and_(min-width:64rem)]:block">
        <button
          aria-controls="hero-carousel-slides"
          aria-label="Revenir à la diapositive précédente"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center border-r opacity-0 ring-1 ring-brand-anthracite/40 backdrop-blur-sm transition-opacity duration-300 ease-out group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-brand-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-anthracite motion-reduce:transition-none ${
            isOriginalSlide
              ? "border-brand-white/40 bg-brand-white/10"
              : "border-brand-anthracite/30 bg-brand-anthracite/10"
          }`}
          onClick={scrollPrev}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-5 text-brand-cyan"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m15 18-6-6 6-6"
              stroke="var(--color-brand-anthracite)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="6"
            />
            <path
              d="m15 18-6-6 6-6"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <path
              d="m15 18-6-6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </div>

      <div className="group absolute inset-y-0 right-0 z-10 hidden w-16 [@media(hover:hover)_and_(pointer:fine)_and_(min-width:64rem)]:block">
        <button
          aria-controls="hero-carousel-slides"
          aria-label="Passer à la diapositive suivante"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center border-l opacity-0 ring-1 ring-brand-anthracite/40 backdrop-blur-sm transition-opacity duration-300 ease-out group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-brand-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-anthracite motion-reduce:transition-none ${
            isOriginalSlide
              ? "border-brand-white/40 bg-brand-white/10"
              : "border-brand-anthracite/30 bg-brand-anthracite/10"
          }`}
          onClick={scrollNext}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-5 text-brand-cyan"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m9 18 6-6-6-6"
              stroke="var(--color-brand-anthracite)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="6"
            />
            <path
              d="m9 18 6-6-6-6"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <path
              d="m9 18 6-6-6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center px-page pb-3">
        <div
          aria-label="Choisir une diapositive"
          className="flex items-center gap-1"
          role="group"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                aria-controls="hero-carousel-slides"
                aria-current={isActive ? "true" : undefined}
                aria-label={`Afficher la diapositive ${index + 1} : ${slide.title}`}
                className={`grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 ${focusOutlineClass}`}
                key={slide.id}
                onClick={() => emblaApi?.scrollTo(index, prefersReducedMotion)}
                type="button"
              >
                <span
                  className={`size-3.5 rounded-full border-2 border-brand-white ring-2 ring-brand-anthracite transition-colors motion-reduce:transition-none ${
                    isActive ? "bg-brand-cyan" : "bg-brand-anthracite"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <p aria-atomic="true" aria-live="polite" className="sr-only">
        Diapositive {activeIndex + 1} sur {slides.length} : {activeSlide.title}
      </p>
    </section>
  );
}
