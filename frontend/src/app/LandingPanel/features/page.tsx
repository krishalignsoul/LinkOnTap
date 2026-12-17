import ExtraFeatures from "@/components/LandingPanel/Features/ExtraFeatures";
import FeatureDeepDives from "@/components/LandingPanel/Features/FeatureDeepDives";
import FeaturesHero from "@/components/LandingPanel/Features/FeaturesHero";
import ShareAnywhere from "@/components/LandingPanel/Features/ShareAnywhere";
import { featuresHero } from "@/constants/LandingPanel/Features/hero";

export const metadata = {
  title: "Features | LinkOnTap",
  description: featuresHero.headline,
};

export default function FeaturesPage() {
  return (
    <main>
      <FeaturesHero />
      <FeatureDeepDives />
      <ExtraFeatures />
      <ShareAnywhere />
    </main>
  );
}
