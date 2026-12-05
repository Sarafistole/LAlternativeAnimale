import Header from "@/components/layout/Header";
import AboutPreview from "@/components/sections/home/AboutPreview";
import AnimalQuickLinks from "@/components/sections/home/AnimalQuickLinks";
import Hero from "@/components/sections/home/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AnimalQuickLinks />
        <AboutPreview />
      </main>
    </>
  );
}
