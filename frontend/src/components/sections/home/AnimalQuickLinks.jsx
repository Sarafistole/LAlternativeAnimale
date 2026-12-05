import Image from "next/image";

const animals = [
  { label: "Chiens", src: "/images/animals/picto-chien.png" },
  { label: "Chats", src: "/images/animals/picto-chat.png" },
  { label: "Chevaux", src: "/images/animals/picto-cheval.png" },
];

export default function AnimalQuickLinks() {
  return (
    <section
      aria-label="Animaux accompagnés"
      className="bg-brand-white px-page py-4 sm:py-5"
    >
      <ul className="mx-auto flex max-w-3xl items-stretch overflow-hidden rounded-xl border border-brand-anthracite/10 bg-brand-cyan/5 px-2 sm:px-3">
        {animals.map(({ label, src }, index) => (
          <li
            key={label}
            className="relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 text-center lg:flex-row lg:gap-2 lg:py-3"
          >
            <Image
              src={src}
              alt=""
              width={1254}
              height={1254}
              unoptimized
              className="size-8 shrink-0 object-contain sm:size-9 lg:size-10"
            />
            <span className="text-xs leading-tight font-bold text-brand-anthracite sm:text-sm">
              {label}
            </span>
            {index < animals.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-1/2 right-0 size-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-cyan"
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
