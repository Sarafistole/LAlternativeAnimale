import HeroCarousel from "@/components/sections/home/HeroCarousel";

const slides = [
  {
    id: "original",
    title: "Mieux se comprendre, vivre mieux ensemble.",
    description:
      "Éducation et accompagnement comportemental des chiens, près de Perpignan.",
    ctaLabel: "Se faire accompagner",
    ctaHref: "/contact",
    variant: "original",
  },
  {
    id: "prestations",
    title: "Chaque chien est unique, son accompagnement aussi.",
    description:
      "Découvrez nos prestations d'éducation et d'accompagnement comportemental canin, adaptées à votre chien et à votre quotidien.",
    ctaLabel: "En savoir plus",
    ctaHref: "/prestations",
    variant: "cyan",
  },
  {
    id: "a-propos",
    title: "Derrière chaque accompagnement, une rencontre.",
    description:
      "Découvrez Alexandra, son approche de l'éducation canine et les valeurs qui guident son accompagnement.",
    ctaLabel: "En savoir plus",
    ctaHref: "/a-propos",
    variant: "white",
  },
];

export default function Hero() {
  return <HeroCarousel slides={slides} />;
}
