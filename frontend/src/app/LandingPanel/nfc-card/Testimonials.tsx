import ProductTestimonials from "@/components/ProductSections/Testimonials";
import { testimonials } from "@/content/LandingPanel/NfcCard/testimonials";

export default function NfcCardTestimonials() {
  return (
    <ProductTestimonials
      id="nfc-card-testimonials"
      content={testimonials}
    />
  );
}
