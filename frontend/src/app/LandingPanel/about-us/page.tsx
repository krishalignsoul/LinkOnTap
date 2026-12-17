import QuickValueStrip from "@/components/LandingPanel/Home/QuickValueStrip";
import { hero } from "@/constants/LandingPanel/Home/hero";

export const metadata = { title: "About LinkOnTap | LinkOnTap" };

export default function AboutUsPage() {
  return (
    <main className="landing-page">
      <h1>About LinkOnTap</h1>
      <p>{hero.description}</p>
      <QuickValueStrip />
    </main>
  );
}
