import PrestationDetailPage from "@/components/sections/prestations/PrestationDetailPage";
import { prestations } from "@/content/prestations";

export const metadata = {
  title: "Bilan comportemental — En construction",
  description: "Page provisoire du bilan comportemental.",
  robots: { index: false, follow: true },
};

export default function BilanComportementalPage() {
  return <PrestationDetailPage prestation={prestations.bilan} />;
}
