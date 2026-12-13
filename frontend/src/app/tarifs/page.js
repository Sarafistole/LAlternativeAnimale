import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TarifsContent from "@/components/sections/tarifs/TarifsContent";

export const metadata = {
  title: "Tarifs",
  description:
    "Découvrez les accompagnements et les tarifs indicatifs de L'Alternative Animale. Devis personnalisé sur demande.",
};

export default function TarifsPage() {
  return (
    <>
      <Header currentPath="/tarifs" />
      <main className="flex flex-1 flex-col">
        <TarifsContent />
      </main>
      <Footer />
    </>
  );
}
