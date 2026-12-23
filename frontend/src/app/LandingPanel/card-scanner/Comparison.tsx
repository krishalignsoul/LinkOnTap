import ProductComparison from "@/components/ProductSections/Comparison";
import { cardScannerComparison } from "@/content/LandingPanel/CardScanner/comparison";

export default function Comparison() {
  return <ProductComparison content={cardScannerComparison} />;
}
