import Benefits from "@/components/LandingPanel/DigitalCards/Benefits";
import Comparison from "@/components/LandingPanel/DigitalCards/Comparison";
import HowItWorks from "@/components/LandingPanel/DigitalCards/HowItWorks";
import MaterialSelection from "@/components/LandingPanel/DigitalCards/MaterialSelection";
import DigitalCardsFAQ from "@/components/LandingPanel/DigitalCards/DigitalCardsFAQ";
import DigitalCardsHero from "@/components/LandingPanel/DigitalCards/DigitalCardsHero";
import DigitalCardsTestimonials from "@/components/LandingPanel/DigitalCards/Testimonials";

export const metadata = { title: "Digital Cards | LinkOnTap" };

export default function DigitalCardsPage() {
  return (
    <main>
      <DigitalCardsHero />
      <MaterialSelection />
      <Benefits />
      <Comparison />
      <HowItWorks />
      <DigitalCardsTestimonials />
      <DigitalCardsFAQ />
    </main>
  );
}
