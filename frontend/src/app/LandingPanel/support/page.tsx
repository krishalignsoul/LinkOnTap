import SupportHero from "@/components/LandingPanel/Support/SupportHero";
import PopularFAQs from "@/components/LandingPanel/Support/PopularFAQs";
import StillNeedHelp from "@/components/LandingPanel/Support/StillNeedHelp";

export const metadata = { title: "Support | LinkOnTap" };

export default function SupportPage() {
  return (
    <main className="bg-ivory">
      <SupportHero />
      <PopularFAQs />
      <StillNeedHelp />
    </main>
  );
}
