import Link from "next/link";

const primaryResponsiveClassName =
  "inline-flex min-h-[clamp(2.75rem,_calc(2.606rem_+_0.714vw),_3.25rem)] shrink-0 items-center justify-center rounded-cta-photo bg-brand-orange px-[clamp(1rem,_calc(0.946rem_+_0.268vw),_1.1875rem)] py-[clamp(0.5rem,_calc(0.464rem_+_0.179vw),_0.625rem)] text-[clamp(0.875rem,_calc(0.83rem_+_0.223vw),_1.03125rem)] leading-none font-bold whitespace-nowrap text-brand-white transition-colors duration-200 hover:bg-brand-orange-hover active:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong";
const primaryBaseClassName =
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-cta-photo bg-brand-orange px-5 py-2.5 font-bold text-brand-white transition-colors duration-200 hover:bg-brand-orange-hover active:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong";
const primaryCompactClassName =
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-cta-photo bg-brand-orange px-4 py-2 text-sm font-bold text-brand-white transition-colors duration-200 hover:bg-brand-orange-hover active:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong";
const secondaryBaseClassName =
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-cta-photo border-2 border-brand-cyan px-5 py-2.5 font-bold transition-colors hover:bg-brand-cyan/10 active:bg-brand-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong";

export default function ContactCta({
  children,
  href = "/contact",
  isCurrent = false,
  variant = "primary",
  size = "responsive",
  textTone = "cyan",
  className = "",
  onClick,
}) {
  const variantClassName =
    variant === "secondary"
      ? `${secondaryBaseClassName} ${
          textTone === "anthracite"
            ? "text-brand-anthracite"
            : "text-brand-cyan"
        }`
      : size === "compact"
        ? primaryCompactClassName
        : size === "base"
          ? primaryBaseClassName
          : primaryResponsiveClassName;

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onClick}
      className={`${variantClassName}${isCurrent ? " ring-2 ring-brand-anthracite ring-offset-2" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
    </Link>
  );
}
