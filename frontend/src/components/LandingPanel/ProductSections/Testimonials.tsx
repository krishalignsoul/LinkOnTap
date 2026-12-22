import type { ComponentProps } from "react";
import Testimonials from "@/components/common/Testimonials/Testimonials";

interface ProductTestimonialsProps {
  id: string;
  content: ComponentProps<typeof Testimonials>;
}

export default function ProductTestimonials({ id, content }: ProductTestimonialsProps) {
  return (
    <Testimonials
      id={id}
      headline={content.headline}
      reviews={content.reviews}
    />
  );
}
