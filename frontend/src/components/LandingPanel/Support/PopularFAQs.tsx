import FAQ from "@/components/common/FAQ/FAQ";
import { popularFAQs } from "@/content/LandingPanel/Support/popularFAQs";

export default function PopularFAQs() {
  return (
    <FAQ
      id="popular-faqs"
      heading={popularFAQs.heading}
      questions={popularFAQs.questions}
    />
  );
}
