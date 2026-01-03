import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustGrid from "@/components/home/TrustGrid";
import CurriculumPreview from "@/components/home/CurriculumPreview";
import Statistics from "@/components/home/Statistics";
import PricingTeaser from "@/components/home/PricingTeaser";
import FinalCTA from "@/components/home/FinalCTA";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Trust Grid Section */}
      <TrustGrid />

      {/* Curriculum Preview */}
      <CurriculumPreview />

      {/* Statistics Section */}
      <Statistics />

      {/* Pricing Teaser */}
      <PricingTeaser />

      {/* Final CTA */}
      <FinalCTA />

      <Footer />
    </main>
  );
}
