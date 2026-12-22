import FAQ from "@/components/common/FAQ/FAQ";
import { nfcCardFAQ } from "@/content/LandingPanel/NfcCard/faq";

export default function NfcCardFAQ() {
  return (
    <FAQ
      id="nfc-card"
      heading={nfcCardFAQ.heading}
      questions={nfcCardFAQ.questions}
    />
  );
}
