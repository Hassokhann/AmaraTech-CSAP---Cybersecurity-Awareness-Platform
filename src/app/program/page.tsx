import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/ui/Button";
import ProgramHeader from "@/components/program/ProgramHeader";
import ModuleCard from "@/components/program/ModuleCard";
import ProgramModules from "@/components/program/ProgramModules";

export const metadata: Metadata = {
  title: "Cybersecurity Training Modules | CSAP Africa",
  description:
    "Master 15 cybersecurity modules across 3 tiers. Real-world scenarios, interactive simulations, and verified certificates.",
};

export default function ProgramPage() {
  return (
    <main className="min-h-screen bg-deep-void">
      <Navbar />

      <div className="pt-24 pb-20">
        {/* Program Header */}
        <ProgramHeader />

        {/* Modules List - Now Server Component */}
        <ProgramModules />

        {/* Enrollment CTA */}
        <div className="container mx-auto px-6">
          <div className="glassmorphic rounded-2xl border border-white/10 p-12 text-center mt-20">
            <h3 className="font-heading font-bold text-holographic text-3xl mb-6">
              Ready to Master Cybersecurity?
            </h3>
            <p className="text-muted-silver/80 text-lg max-w-2xl mx-auto mb-10">
              Join thousands of African professionals securing their
              organizations with CSAP training.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" className="group">
                <span className="flex items-center">
                  Enroll Now
                  <span className="ml-3 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </span>
              </Button>
              <Button variant="secondary" size="lg">
                Request Team Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
