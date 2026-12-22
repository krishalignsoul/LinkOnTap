import ProductFAQ from "@/components/LandingPanel/ProductSections/ProductFAQ";
import { nfcCardFAQ } from "@/content/LandingPanel/NfcCard/faq";

export default function NfcCardFAQ() {
  return (
    <ProductFAQ
      id="nfc-card"
      content={nfcCardFAQ}
    />
  );
}
