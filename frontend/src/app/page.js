import Header from "@/components/layout/Header";
import AnimalQuickLinks from "@/components/sections/home/AnimalQuickLinks";
import Hero from "@/components/sections/home/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AnimalQuickLinks />
      </main>
    </>
  );
}
