import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PrestationsContent from "@/components/sections/prestations/PrestationsContent";

export const metadata = {
  title: "Prestations",
  description:
    "Découvrez les prestations d'éducation et d'accompagnement comportemental pour les chiens dans le Vallespir et les Albères.",
};

export default function PrestationsPage() {
  return (
    <>
      <Header currentPath="/prestations" />
      <main className="flex flex-1 flex-col">
        <PrestationsContent />
      </main>
      <Footer />
    </>
  );
}
