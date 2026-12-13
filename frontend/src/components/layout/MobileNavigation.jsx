"use client";

import Link from "next/link";
import ContactCta from "@/components/ui/ContactCta";
import { useEffect, useRef, useState } from "react";

const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)";

export default function MobileNavigation({ items, currentPath }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const previousPathRef = useRef(currentPath);

  useEffect(() => {
    if (previousPathRef.current === currentPath) {
      return;
    }

    previousPathRef.current = currentPath;
    setIsOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const desktopMediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const closeOnDesktop = (event) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    desktopMediaQuery.addEventListener("change", closeOnDesktop);
    return () =>
      desktopMediaQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="ml-auto grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong lg:hidden"
      >
        <span
          aria-hidden="true"
          className="grid size-9 place-content-center gap-1"
        >
          <span
            className={`h-0.5 w-4 rounded-full bg-brand-anthracite transition-[transform,opacity] duration-200 motion-reduce:transition-none ${
              isOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-4 rounded-full bg-brand-anthracite transition-[transform,opacity] duration-200 motion-reduce:transition-none ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-4 rounded-full bg-brand-anthracite transition-[transform,opacity] duration-200 motion-reduce:transition-none ${
              isOpen ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        className={`absolute inset-x-0 top-full z-50 max-h-[calc(100dvh_-_5rem)] overflow-y-auto border-t border-brand-anthracite/10 bg-brand-white px-page py-4 shadow-lg lg:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-2">
          {items.map(({ label, href }) => {
            const isCurrentPage = currentPath === href;
            const isContact = href === "/contact";
            if (isContact) {
              return (
                <li key={href}>
                  <ContactCta
                    href={href}
                    size="base"
                    isCurrent={isCurrentPage}
                    className="w-full"
                    onClick={closeMenu}
                  >
                    {label}
                  </ContactCta>
                </li>
              );
            }

            const linkClassName = `flex min-h-11 w-full items-center rounded-lg border-l-4 px-4 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong ${
              isCurrentPage
                ? "border-brand-orange bg-brand-cyan/10 font-bold text-brand-orange-strong"
                : "border-transparent font-semibold text-brand-anthracite hover:bg-brand-cyan/10 hover:text-brand-orange-strong"
            }`;

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isCurrentPage ? "page" : undefined}
                  onClick={closeMenu}
                  className={linkClassName}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
