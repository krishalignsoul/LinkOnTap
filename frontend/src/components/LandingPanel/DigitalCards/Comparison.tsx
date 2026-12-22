import ProductComparison from "@/components/LandingPanel/ProductSections/Comparison";
import { digitalCardsComparison } from "@/content/LandingPanel/DigitalCards/comparison";

export default function Comparison() {
  return <ProductComparison content={digitalCardsComparison} />;
}
