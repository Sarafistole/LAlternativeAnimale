import PrestationDetailPage from "@/components/sections/prestations/PrestationDetailPage";
import { prestations } from "@/content/prestations";

export const metadata = {
  title: "Forfait de rééducation comportementale — En construction",
  description: "Page provisoire du forfait de rééducation comportementale.",
  robots: { index: false, follow: true },
};

export default function ForfaitReeducationComportementalePage() {
  return <PrestationDetailPage prestation={prestations.reeducation} />;
}
