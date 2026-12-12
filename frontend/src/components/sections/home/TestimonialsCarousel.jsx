"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const AUTO_SCROLL_OPTIONS = {
  direction: "forward",
  speed: 0.8,
  startDelay: 700,
  playOnInit: false,
  stopOnFocusIn: false,
  stopOnInteraction: true,
  stopOnMouseEnter: false,
};

const AUTO_SCROLL_PLUGIN = AutoScroll(AUTO_SCROLL_OPTIONS);
const EMBLA_PLUGINS = [AUTO_SCROLL_PLUGIN];
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const TOUCH_DEVICE_QUERY = "(hover: none) and (pointer: coarse)";

function subscribeToMotionPreference(onChange) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function subscribeToTouchPreference(onChange) {
  const mediaQuery = window.matchMedia(TOUCH_DEVICE_QUERY);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getTouchPreference() {
  return window.matchMedia(TOUCH_DEVICE_QUERY).matches;
}

function getServerMotionPreference() {
  return null;
}

function getServerTouchPreference() {
  return false;
}

function isFineMousePointer(event) {
  return (
    event.pointerType === "mouse" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

function getCardFromTarget(target) {
  return target instanceof Element ? target.closest("article") : null;
}

export default function TestimonialsCarousel({ testimonials }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
      direction: "rtl",
      loop: true,
    },
    EMBLA_PLUGINS,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );
  const isTouchDevice = useSyncExternalStore(
    subscribeToTouchPreference,
    getTouchPreference,
    getServerTouchPreference,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const isPlayingRef = useRef(false);
  const manualPauseRef = useRef(false);
  const hoverPauseRef = useRef(false);
  const focusPauseRef = useRef(false);
  const touchGestureRef = useRef(null);

  const startAutoScroll = useCallback(
    (userInitiated = false) => {
      if (
        !emblaApi ||
        manualPauseRef.current ||
        hoverPauseRef.current ||
        focusPauseRef.current ||
        ((prefersReducedMotion === null || prefersReducedMotion) &&
          !userInitiated)
      ) {
        return;
      }

      emblaApi.plugins().autoScroll.play(userInitiated ? 0 : undefined);
    },
    [emblaApi, prefersReducedMotion],
  );

  useEffect(() => {
    if (!emblaApi || prefersReducedMotion === null) {
      return;
    }

    const autoScroll = emblaApi.plugins().autoScroll;
    const handlePlay = () => {
      isPlayingRef.current = true;
      setIsPlaying(true);
    };
    const handleStop = () => {
      isPlayingRef.current = false;
      setIsPlaying(false);
    };

    emblaApi.on("autoScroll:play", handlePlay);
    emblaApi.on("autoScroll:stop", handleStop);

    if (!prefersReducedMotion) {
      startAutoScroll();
    } else {
      autoScroll.stop();
    }

    return () => {
      emblaApi
        .off("autoScroll:play", handlePlay)
        .off("autoScroll:stop", handleStop);
    };
  }, [emblaApi, prefersReducedMotion, startAutoScroll]);

  const pauseManually = useCallback(() => {
    manualPauseRef.current = true;
    isPlayingRef.current = false;
    setIsPlaying(false);
    emblaApi?.plugins().autoScroll.stop();
  }, [emblaApi]);

  const resumeManually = useCallback(() => {
    manualPauseRef.current = false;
    focusPauseRef.current = false;
    startAutoScroll(true);
  }, [startAutoScroll]);

  const handleCardPointerEnter = useCallback(
    (event, testimonialId) => {
      if (!isFineMousePointer(event)) {
        return;
      }

      hoverPauseRef.current = true;
      setHoveredCard(testimonialId);
      emblaApi?.plugins().autoScroll.stop();
    },
    [emblaApi],
  );

  const handleCardPointerLeave = useCallback(
    (event) => {
      if (!isFineMousePointer(event)) {
        return;
      }

      const nextCard = getCardFromTarget(event.relatedTarget);
      const carousel = event.currentTarget.closest("#testimonials-carousel");

      if (nextCard && carousel?.contains(nextCard)) {
        return;
      }

      hoverPauseRef.current = false;
      setHoveredCard(null);
      startAutoScroll();
    },
    [startAutoScroll],
  );

  const handlePointerDown = useCallback(
    (event) => {
      if (event.pointerType !== "touch" || !getCardFromTarget(event.target)) {
        return;
      }

      touchGestureRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        wasPlaying: isPlayingRef.current,
        wasManuallyPaused: manualPauseRef.current,
      };
      emblaApi?.plugins().autoScroll.stop();
    },
    [emblaApi],
  );

  const finishTouchGesture = useCallback(
    (event, wasCancelled = false) => {
      const gesture = touchGestureRef.current;

      if (!gesture || gesture.pointerId !== event.pointerId) {
        return;
      }

      touchGestureRef.current = null;
      const moved =
        Math.hypot(
          event.clientX - gesture.startX,
          event.clientY - gesture.startY,
        ) > 10;

      if (wasCancelled || moved) {
        if (
          gesture.wasPlaying &&
          !gesture.wasManuallyPaused &&
          !manualPauseRef.current
        ) {
          startAutoScroll();
        }

        return;
      }

      if (manualPauseRef.current) {
        window.requestAnimationFrame(resumeManually);
      } else {
        pauseManually();
      }
    },
    [pauseManually, resumeManually, startAutoScroll],
  );

  const handleFocus = useCallback(
    (event) => {
      if (!event.target.matches(":focus-visible")) {
        return;
      }

      focusPauseRef.current = true;
      emblaApi?.plugins().autoScroll.stop();
    },
    [emblaApi],
  );

  const handleBlur = useCallback(
    (event) => {
      if (event.currentTarget.contains(event.relatedTarget)) {
        return;
      }

      focusPauseRef.current = false;
      startAutoScroll();
    },
    [startAutoScroll],
  );

  return (
    <div onBlurCapture={handleBlur} onFocusCapture={handleFocus}>
      <div
        ref={emblaRef}
        id="testimonials-carousel"
        aria-label="Carrousel de témoignages"
        aria-describedby="testimonials-carousel-instructions testimonials-carousel-keyboard-help"
        aria-roledescription="carrousel"
        className="[touch-action:pan-y_pinch-zoom] overflow-clip px-0 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan sm:px-4 sm:[overflow-clip-margin:28px]"
        dir="rtl"
        role="region"
        tabIndex={0}
        onPointerDownCapture={handlePointerDown}
        onPointerUpCapture={finishTouchGesture}
        onPointerCancelCapture={(event) => finishTouchGesture(event, true)}
      >
        <div className="-mr-4 flex items-stretch">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="min-w-0 shrink-0 basis-full pr-4 sm:basis-1/2 lg:basis-1/3"
            >
              <article
                aria-label={`Témoignage fictif de démonstration de ${testimonial.author?.name || "personne anonyme"}`}
                aria-roledescription="carte de témoignage"
                className={`relative flex h-full min-h-72 flex-col rounded-3xl bg-brand-white p-5 shadow-sm shadow-brand-anthracite/10 transition-transform duration-300 ease-out motion-reduce:transition-none sm:p-6 ${
                  hoveredCard === testimonial.id
                    ? "z-10 scale-[1.05]"
                    : "z-0 scale-100"
                }`}
                role="group"
                dir="ltr"
                onPointerEnter={(event) =>
                  handleCardPointerEnter(event, testimonial.id)
                }
                onPointerLeave={handleCardPointerLeave}
              >
                <header className="mb-5 flex items-center gap-3">
                  <div
                    aria-label="Emplacement réservé à une future photo ou à un avatar"
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-cyan/10 text-brand-cyan-strong"
                    role="img"
                  >
                    <svg
                      aria-hidden="true"
                      className="size-6"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        cx="12"
                        cy="8"
                        r="3.25"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M5.5 20c.45-3.45 2.95-5.25 6.5-5.25s6.05 1.8 6.5 5.25"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="1.7"
                      />
                    </svg>
                  </div>
                  <p className="min-w-0 font-bold text-brand-orange">
                    {testimonial.author?.name || "Témoignage anonyme"}
                  </p>
                </header>

                <blockquote className="flex-1 text-sm leading-relaxed text-brand-anthracite sm:text-base">
                  {testimonial.text}
                </blockquote>

                {testimonial.rating != null && (
                  <p className="mt-4 text-sm font-semibold text-brand-anthracite">
                    Note : {testimonial.rating} sur 5
                  </p>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>

      <button
        aria-label={
          isPlaying
            ? "Mettre en pause le défilement des témoignages"
            : "Reprendre le défilement des témoignages"
        }
        aria-controls="testimonials-carousel"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:bottom-4 focus-visible:left-4 focus-visible:z-50 focus-visible:min-h-11 focus-visible:rounded-full focus-visible:bg-brand-cyan focus-visible:px-5 focus-visible:font-bold focus-visible:text-brand-anthracite focus-visible:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-anthracite"
        onClick={isPlaying ? pauseManually : resumeManually}
        type="button"
      >
        {isPlaying ? "Mettre en pause" : "Reprendre"}
      </button>

      <p
        id="testimonials-carousel-instructions"
        className="mt-2 px-4 text-center text-sm text-brand-anthracite/80"
      >
        {isTouchDevice
          ? "Touchez un témoignage pour mettre le défilement en pause. Touchez à nouveau pour reprendre."
          : "Survolez ou touchez un témoignage pour prendre le temps de le lire."}
      </p>

      <p id="testimonials-carousel-keyboard-help" className="sr-only">
        Avec le clavier, le carrousel se met en pause lorsqu’il reçoit le focus.
        Le bouton de pause ou de reprise apparaît lorsqu’il reçoit le focus
        clavier.
      </p>
    </div>
  );
}
