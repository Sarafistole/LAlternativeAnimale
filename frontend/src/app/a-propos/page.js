import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutContent from "@/components/sections/about/AboutContent";

export const metadata = {
  title: "À propos",
  description:
    "Découvrez le parcours d'Alexandra et l'approche de L'Alternative Animale pour accompagner les duos humain-chien.",
};

export default function AProposPage() {
  return (
    <>
      <Header currentPath="/a-propos" />
      <main className="flex flex-1 flex-col">
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
