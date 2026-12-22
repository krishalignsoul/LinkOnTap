import Benefits from "@/components/LandingPanel/NfcCard/Benefits";
import Comparison from "@/components/LandingPanel/NfcCard/Comparison";
import HowItWorks from "@/components/LandingPanel/NfcCard/HowItWorks";
import MaterialSelection from "@/components/LandingPanel/NfcCard/MaterialSelection";
import NfcCardFAQ from "@/components/LandingPanel/NfcCard/NfcCardFAQ";
import NfcCardHero from "@/components/LandingPanel/NfcCard/NfcCardHero";
import NfcCardTestimonials from "@/components/LandingPanel/NfcCard/Testimonials";

export const metadata = { title: "NFC Card | LinkOnTap" };

export default function NfcCardPage() {
  return (
    <main>
      <NfcCardHero />
      <MaterialSelection />
      <Benefits />
      <Comparison />
      <HowItWorks />
      <NfcCardTestimonials />
      <NfcCardFAQ />
    </main>
  );
}
