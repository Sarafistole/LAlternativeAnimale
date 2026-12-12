import Link from "next/link";

const className =
  "inline-flex min-h-[clamp(2.75rem,_calc(2.606rem_+_0.714vw),_3.25rem)] shrink-0 items-center justify-center rounded-full bg-brand-orange px-[clamp(1rem,_calc(0.946rem_+_0.268vw),_1.1875rem)] py-[clamp(0.5rem,_calc(0.464rem_+_0.179vw),_0.625rem)] text-[clamp(0.875rem,_calc(0.83rem_+_0.223vw),_1.03125rem)] leading-none font-bold whitespace-nowrap text-brand-white transition-colors duration-200 hover:bg-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-strong";

export default function ContactCta({
  children,
  href = "/contact",
  isCurrent = false,
}) {
  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className={`${className}${isCurrent ? " ring-2 ring-brand-anthracite ring-offset-2" : ""}`}
    >
      {children}
    </Link>
  );
}
