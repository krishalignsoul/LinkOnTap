import Benefits from "./Benefits";
import Comparison from "./Comparison";
import HowItWorks from "./HowItWorks";
import MaterialSelection from "./MaterialSelection";
import DigitalCardsFAQ from "./DigitalCardsFAQ";
import DigitalCardsHero from "./DigitalCardsHero";
import DigitalCardsTestimonials from "./Testimonials";
import LiveDemo from "./LiveDemo";
import ShareAnywhere from "@/app/LandingPanel/features/ShareAnywhere";

export const metadata = { title: "Digital Cards | LinkOnTap" };

export default function DigitalCardsPage() {
  return (
    <main>
      <DigitalCardsHero />
      <Benefits />
      <LiveDemo />
      <HowItWorks />
      <ShareAnywhere />
      <DigitalCardsFAQ />
    </main>
  );
}
