import ProductTestimonials from "@/components/ProductSections/Testimonials";
import { testimonials } from "@/content/LandingPanel/CardScanner/testimonials";

export default function CardScannerTestimonials() {
  return (
    <ProductTestimonials
      id="card-scanner-testimonials"
      content={testimonials}
    />
  );
}
