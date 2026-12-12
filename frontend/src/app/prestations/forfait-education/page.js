import PrestationDetailPage from "@/components/sections/prestations/PrestationDetailPage";
import { prestations } from "@/content/prestations";

export const metadata = {
  title: "Forfait d'éducation — En construction",
  description: "Page provisoire du forfait d'éducation.",
  robots: { index: false, follow: true },
};

export default function ForfaitEducationPage() {
  return <PrestationDetailPage prestation={prestations.education} />;
}
