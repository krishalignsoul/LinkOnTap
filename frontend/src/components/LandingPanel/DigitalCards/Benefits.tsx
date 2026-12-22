import ProductBenefits from "@/components/LandingPanel/ProductSections/Benefits";
import { digitalCardsBenefits } from "@/content/LandingPanel/DigitalCards/benefits";

export default function Benefits() {
  return <ProductBenefits content={digitalCardsBenefits} />;
}
