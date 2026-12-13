import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutPreview from "@/components/sections/home/AboutPreview";
import ContactBanner from "@/components/sections/home/ContactBanner";
import Hero from "@/components/sections/home/Hero";
import TestimonialsPreview from "@/components/sections/home/TestimonialsPreview";

export const metadata = {
  title: "Éducation canine | L'Alternative Animale",
  description:
    "Éducation et accompagnement comportemental des chiens dans le Vallespir et les Albères. Mieux comprendre votre chien et construire une relation de confiance au quotidien.",
};

export default function Home() {
  return (
    <>
      <Header currentPath="/" />
      <main className="flex flex-col gap-section">
        <Hero />
        <AboutPreview />
        <TestimonialsPreview />
        <ContactBanner />
      </main>
      <Footer />
    </>
  );
}
