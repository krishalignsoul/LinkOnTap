import MiniFAQ from "@/components/LandingPanel/Home/MiniFAQ";
import { popularFAQs } from "@/content/LandingPanel/Support/popularFAQs";

export default function PopularFAQs() {
  return (
    <MiniFAQ
      id="popular-faqs"
      heading={popularFAQs.heading}
      questions={popularFAQs.questions}
      showButton={false}
    />
  );
}
