import ProductTestimonials from "@/components/LandingPanel/ProductSections/Testimonials";
import { testimonials } from "@/content/LandingPanel/DigitalCards/testimonials";

export default function DigitalCardsTestimonials() {
  return (
    <ProductTestimonials
      id="digital-cards-testimonials"
      content={testimonials}
    />
  );
}
