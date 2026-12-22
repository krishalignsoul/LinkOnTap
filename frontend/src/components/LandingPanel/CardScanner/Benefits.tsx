import ProductBenefits from "@/components/LandingPanel/ProductSections/Benefits";
import { cardScannerBenefits } from "@/content/LandingPanel/CardScanner/benefits";

export default function Benefits() {
  return <ProductBenefits content={cardScannerBenefits} />;
}
