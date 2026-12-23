import SupportHero from "./SupportHero";
import PopularFAQs from "./PopularFAQs";
import StillNeedHelp from "./StillNeedHelp";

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
