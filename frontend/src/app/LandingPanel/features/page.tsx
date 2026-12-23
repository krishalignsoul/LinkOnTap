import ExtraFeatures from "./ExtraFeatures";
import FeatureDeepDives from "./FeatureDeepDives";
import FeaturesHero from "./FeaturesHero";
import ShareAnywhere from "./ShareAnywhere";
import { featuresHero } from "@/content/LandingPanel/Features/hero";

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
