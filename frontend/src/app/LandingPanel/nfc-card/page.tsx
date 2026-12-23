import Benefits from "./Benefits";
import Comparison from "./Comparison";
import HowItWorks from "./HowItWorks";
import MaterialSelection from "./MaterialSelection";
import NfcCardFAQ from "./NfcCardFAQ";
import NfcCardHero from "./NfcCardHero";
import NfcCardTestimonials from "./Testimonials";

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
