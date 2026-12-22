import ProductComparison from "@/components/LandingPanel/ProductSections/Comparison";
import { cardScannerComparison } from "@/content/LandingPanel/CardScanner/comparison";

export default function Comparison() {
  return <ProductComparison content={cardScannerComparison} />;
}
