import ProductFAQ from "@/components/ProductSections/ProductFAQ";
import { cardScannerFAQ } from "@/content/LandingPanel/CardScanner/faq";

export default function CardScannerFAQ() {
  return (
    <ProductFAQ
      id="card-scanner"
      content={cardScannerFAQ}
    />
  );
}
