import Image from "next/image";
import Link from "next/link";
import ContactCta from "@/components/ui/ContactCta";

const navigationItems = [
  { label: "Accueil", href: "/" },
  { label: "Prestations", href: "/prestations" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Avis", href: "/avis" },
  { label: "À propos", href: "/a-propos" },
];

export default function Header({ currentPath }) {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-anthracite/10 bg-brand-white">
      <div className="flex w-full items-center gap-4 px-page py-[clamp(0.625rem,_calc(0.554rem_+_0.36vw),_0.875rem)]">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-[clamp(0.5rem,_calc(0.357rem_+_0.357vw),_0.625rem)] rounded-sm text-brand-anthracite focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong"
        >
          <Image
            src="/images/branding/logo-alternative-animale.png"
            alt=""
            width={2048}
            height={2048}
            unoptimized
            className="size-[clamp(2.5rem,_calc(2.214rem_+_1.429vw),_3.5rem)] shrink-0 object-contain"
          />
          <span className="text-[clamp(0.8125rem,_calc(0.714rem_+_0.491vw),_1.15625rem)] leading-none font-bold whitespace-nowrap">
            L&apos;Alternative Animale
          </span>
        </Link>

        <div className="ml-auto hidden items-center gap-[clamp(2rem,_calc(1.077rem_+_1.442vw),_2.375rem)] lg:flex">
          <nav aria-label="Navigation principale" className="flex items-center">
            <ul className="flex items-center gap-[clamp(1rem,_calc(2.88vw_-_0.846rem),_1.75rem)]">
              {navigationItems.map(({ label, href }) => {
                const isCurrentPage = currentPath === href;

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isCurrentPage ? "page" : undefined}
                      className={`flex min-h-[clamp(2.75rem,_calc(2.606rem_+_0.714vw),_3.25rem)] items-center rounded-sm text-[clamp(0.875rem,_calc(0.83rem_+_0.223vw),_1.03125rem)] hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-strong ${
                        isCurrentPage
                          ? "flex-col justify-center gap-1 font-bold text-brand-orange-strong"
                          : "font-semibold text-brand-anthracite"
                      }`}
                    >
                      <span>{label}</span>
                      {isCurrentPage && (
                        <span
                          aria-hidden="true"
                          className="h-0.5 w-full rounded-full bg-brand-orange"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ContactCta isCurrent={currentPath === "/contact"}>
            Nous contacter
          </ContactCta>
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
