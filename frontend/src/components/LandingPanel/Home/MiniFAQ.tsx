import FAQ from "@/components/common/FAQ/FAQ";
import { miniFAQ } from "@/content/LandingPanel/Home/miniFAQ";

export default function MiniFAQ() {
  return (
    <FAQ
      id="support"
      heading={miniFAQ.heading}
      questions={miniFAQ.questions}
      action={{ label: miniFAQ.link, href: miniFAQ.supportUrl }}
    />
  );
}
