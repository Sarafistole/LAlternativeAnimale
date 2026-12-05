export default function Hero() {
  return (
    <section
      id="accueil"
      aria-labelledby="home-hero-title"
      className="relative isolate flex min-h-[clamp(22rem,100vw,30rem)] flex-col overflow-hidden bg-brand-anthracite text-brand-white md:min-h-[clamp(28rem,55vw,34rem)] lg:min-h-[clamp(18rem,24vw,22rem)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-anthracite via-brand-anthracite to-brand-cyan-strong/40"
      />

      <div className="relative mx-auto grid w-full flex-1 grid-cols-1 items-center px-page pt-section lg:grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] lg:gap-x-8 lg:pt-6">
        <span
          aria-hidden="true"
          className="hidden size-10 place-items-center rounded-full border border-brand-cyan-strong/40 bg-brand-white text-brand-cyan-strong lg:col-start-1 lg:grid"
        >
          <svg
            aria-hidden="true"
            className="size-4 md:size-5"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m15 18-6-6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </span>

        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center lg:col-start-2 lg:row-start-1 lg:mx-0 lg:items-start lg:text-left">
          <h1
            id="home-hero-title"
            className="text-subheading leading-tight font-bold sm:text-heading"
          >
            Mieux se comprendre, vivre mieux ensemble.
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-white">
            Éducation et accompagnement comportemental des chiens, chats et
            chevaux, près de Perpignan.
          </p>

          <div className="mt-6 flex w-full justify-center lg:mt-4 lg:justify-start">
            <span className="inline-flex items-center justify-center rounded-full bg-brand-orange px-5 py-3 text-sm font-bold text-brand-white">
              Se faire accompagner
            </span>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="hidden size-10 place-items-center rounded-full border border-brand-cyan-strong/40 bg-brand-white text-brand-cyan-strong lg:col-start-3 lg:row-start-1 lg:grid"
        >
          <svg
            aria-hidden="true"
            className="size-4 md:size-5"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m9 18 6-6-6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </span>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-auto flex w-full items-center justify-center gap-3 px-page pt-6 pb-6"
      >
        <span className="size-3 rounded-full bg-brand-white" />
        <span className="size-3.5 rounded-full bg-brand-cyan ring-2 ring-brand-white" />
        <span className="size-3 rounded-full bg-brand-white" />
      </div>
    </section>
  );
}
