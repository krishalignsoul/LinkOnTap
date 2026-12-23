import Benefits from "./Benefits";
import Comparison from "./Comparison";
import HowItWorks from "./HowItWorks";
import MaterialSelection from "./MaterialSelection";
import CardScannerFAQ from "./CardScannerFAQ";
import CardScannerHero from "./CardScannerHero";
import CardScannerTestimonials from "./Testimonials";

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
