import ProductTestimonials from "@/components/LandingPanel/ProductSections/Testimonials";
import { testimonials } from "@/content/LandingPanel/CardScanner/testimonials";

export default function CardScannerTestimonials() {
  return (
    <ProductTestimonials
      id="card-scanner-testimonials"
      content={testimonials}
    />
  );
}
