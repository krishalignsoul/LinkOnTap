import Benefits from "@/components/LandingPanel/CardScanner/Benefits";
import Comparison from "@/components/LandingPanel/CardScanner/Comparison";
import HowItWorks from "@/components/LandingPanel/CardScanner/HowItWorks";
import MaterialSelection from "@/components/LandingPanel/CardScanner/MaterialSelection";
import CardScannerFAQ from "@/components/LandingPanel/CardScanner/CardScannerFAQ";
import CardScannerHero from "@/components/LandingPanel/CardScanner/CardScannerHero";
import CardScannerTestimonials from "@/components/LandingPanel/CardScanner/Testimonials";

export const metadata = { title: "Card Scanner | LinkOnTap" };

export default function CardScannerPage() {
  return (
    <main>
      <CardScannerHero />
      <Benefits />
      <MaterialSelection />
      <Comparison />
      <HowItWorks />
      <CardScannerTestimonials />
      <CardScannerFAQ />
    </main>
  );
}
