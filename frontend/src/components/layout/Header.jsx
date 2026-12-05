import Image from "next/image";
import Link from "next/link";

const navigationItems = [
  { label: "Accueil", href: "/" },
  { label: "Prestations", href: "/prestations" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Avis", href: "/avis" },
  { label: "À propos", href: "/a-propos" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-anthracite/10 bg-brand-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-page py-2.5 sm:py-3">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-sm text-brand-anthracite focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong"
        >
          <Image
            src="/images/branding/logo-alternative-animale.png"
            alt=""
            width={2048}
            height={2048}
            unoptimized
            className="size-10 shrink-0 object-contain sm:size-11 lg:size-12"
          />
          <span className="text-[0.8125rem] leading-none font-bold whitespace-nowrap sm:text-sm lg:text-base">
            L&apos;Alternative Animale
          </span>
        </Link>

        <div className="ml-auto hidden items-center gap-8 lg:flex">
          <nav aria-label="Navigation principale" className="flex items-center">
            <ul className="flex items-center gap-4 xl:gap-6">
              {navigationItems.map(({ label, href }) => (
                <li key={href}>
                  {href === "/" ? (
                    <Link
                      href={href}
                      aria-current="page"
                      className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-sm text-sm font-bold text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong"
                    >
                      <span>{label}</span>
                      <span
                        aria-hidden="true"
                        className="h-0.5 w-full rounded-full bg-brand-orange"
                      />
                    </Link>
                  ) : (
                    <span className="flex min-h-11 items-center text-sm font-semibold text-brand-anthracite">
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <span className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-orange px-4 py-2 text-sm font-bold text-brand-white">
            Nous contacter
          </span>
        </div>

        <div
          aria-hidden="true"
          className="ml-auto grid size-9 shrink-0 place-content-center gap-1 rounded-full border border-brand-anthracite/20 bg-brand-white lg:hidden"
        >
          <span className="h-0.5 w-4 rounded-full bg-brand-anthracite" />
          <span className="h-0.5 w-4 rounded-full bg-brand-anthracite" />
          <span className="h-0.5 w-4 rounded-full bg-brand-anthracite" />
        </div>
        <span className="sr-only lg:hidden">
          Emplacement réservé au menu mobile, non interactif.
        </span>
      </div>
    </header>
  );
}
