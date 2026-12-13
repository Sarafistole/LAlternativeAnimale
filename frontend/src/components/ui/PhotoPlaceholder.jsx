export default function PhotoPlaceholder({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`grid aspect-[4/3] w-full place-items-center rounded-cta-photo border border-dashed border-brand-anthracite bg-brand-placeholder p-4 text-center ${className}`}
    >
      <span className="text-sm font-semibold text-brand-anthracite">
        Photo à importer
      </span>
    </div>
  );
}
