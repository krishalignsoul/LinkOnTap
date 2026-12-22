import Testimonials from "@/components/common/Testimonials/Testimonials";
import { testimonials } from "@/content/LandingPanel/Home/testimonials";

export default function HomeTestimonials() {
  return <Testimonials id="use-cases" {...testimonials} />;
}
