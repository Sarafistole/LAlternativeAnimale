import PrestationDetailPage from "@/components/sections/prestations/PrestationDetailPage";
import { prestations } from "@/content/prestations";

export const metadata = {
  title:
    "Forfait d'accompagnement des difficultés liées à la solitude — En construction",
  description:
    "Page provisoire de l'accompagnement des difficultés liées à la solitude.",
  robots: { index: false, follow: true },
};

export default function ForfaitAccompagnementSolitudePage() {
  return <PrestationDetailPage prestation={prestations.solitude} />;
}
