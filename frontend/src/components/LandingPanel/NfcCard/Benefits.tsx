import ProductBenefits from "@/components/LandingPanel/ProductSections/Benefits";
import { nfcCardBenefits } from "@/content/LandingPanel/NfcCard/benefits";

export default function Benefits() {
  return <ProductBenefits content={nfcCardBenefits} />;
}
