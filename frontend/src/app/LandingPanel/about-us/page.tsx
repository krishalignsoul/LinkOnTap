import AboutPainPoints from "@/components/LandingPanel/About/AboutPainPoints";
import Founders from "@/components/LandingPanel/About/Founders";
import MissionVision from "@/components/LandingPanel/About/MissionVision";
import OriginStory from "@/components/LandingPanel/About/OriginStory";

export const metadata = { title: "About Us | LinkOnTap" };

export default function AboutUsPage() {
  return (
    <main className="landing-page">
      <AboutPainPoints />
      <MissionVision />
      <OriginStory />
      <Founders />
    </main>
  );
}
