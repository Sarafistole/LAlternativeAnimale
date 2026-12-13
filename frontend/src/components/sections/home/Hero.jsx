import HeroCarousel from "@/components/sections/home/HeroCarousel";

const slides = [
  {
    id: "original",
    title: "Mieux se comprendre, vivre mieux ensemble.",
    description:
      "Chaque chien a sa personnalité, son histoire et ses besoins. Apprenons à mieux le comprendre pour construire, ensemble, une relation de confiance au quotidien.",
    ctaLabel: "Se faire accompagner",
    ctaHref: "/contact",
    variant: "original",
  },
  {
    id: "prestations",
    title: "Chaque chien est unique, son accompagnement aussi.",
    description:
      "Éducation, compréhension des comportements et accompagnement du quotidien : découvrez une approche pensée pour votre chien et votre relation.",
    ctaLabel: "En savoir plus",
    ctaHref: "/prestations",
    variant: "cyan",
  },
  {
    id: "a-propos",
    title: "Derrière chaque accompagnement, une rencontre.",
    description:
      "Découvrez Alexandra, son histoire avec Buck et la conviction qui guide L'Alternative Animale : apprendre à mieux se comprendre pour avancer ensemble.",
    ctaLabel: "En savoir plus",
    ctaHref: "/a-propos",
    variant: "white",
  },
];

export default function Hero() {
  return <HeroCarousel slides={slides} />;
}
