import ProductFAQ from "@/components/LandingPanel/ProductSections/ProductFAQ";
import { digitalCardsFAQ } from "@/content/LandingPanel/DigitalCards/faq";

export default function DigitalCardsFAQ() {
  return (
    <ProductFAQ
      id="digital-cards"
      content={digitalCardsFAQ}
    />
  );
}
