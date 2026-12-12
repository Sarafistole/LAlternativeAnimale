import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutPreview from "@/components/sections/home/AboutPreview";
import ContactBanner from "@/components/sections/home/ContactBanner";
import Hero from "@/components/sections/home/Hero";
import TestimonialsPreview from "@/components/sections/home/TestimonialsPreview";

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
