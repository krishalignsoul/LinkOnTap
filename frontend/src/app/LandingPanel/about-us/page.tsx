import AboutPainPoints from "@/components/LandingPanel/About/AboutPainPoints";
import MissionVision from "@/components/LandingPanel/About/MissionVision";

export const metadata = { title: "About Us | LinkOnTap" };

export default function AboutUsPage() {
  return (
    <main className="landing-page">
      <AboutPainPoints />
      <MissionVision />
    </main>
  );
}
