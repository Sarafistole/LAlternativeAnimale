export default function PhotoPlaceholder({ className = "" }) {
  return (
    <div
      role="img"
      aria-label="Photo à implémenter"
      className={`grid aspect-[4/3] w-full place-items-center rounded-3xl border border-dashed border-brand-anthracite/30 bg-[#E7EAED] p-4 text-center ${className}`}
    >
      <span
        aria-hidden="true"
        className="text-sm font-semibold text-brand-anthracite"
      >
        Photo à implémenter
      </span>
    </div>
  );
}
