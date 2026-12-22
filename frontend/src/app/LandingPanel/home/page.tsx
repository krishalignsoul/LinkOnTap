import HeroSection from "@/components/LandingPanel/Home/HeroSection";
import QuickValueStrip from "@/components/LandingPanel/Home/QuickValueStrip";
import LiveDemo from "@/components/LandingPanel/Home/LiveDemo";
import ProblemSolution from "@/components/LandingPanel/Home/ProblemSolution";
import CoreFeatures from "@/components/LandingPanel/Home/CoreFeatures";
import HowItWorks from "@/components/LandingPanel/Home/HowItWorks";
import ScreenGallery from "@/components/LandingPanel/Home/ScreenGallery";
import CardMaterials from "@/components/LandingPanel/Home/CardMaterials";
import Testimonials from "@/components/LandingPanel/Home/Testimonials";
import MiniFAQ from "@/components/LandingPanel/Home/MiniFAQ";

export default function Home() {
  return (
    <main id="home">
      <div className="hero-frame">
        <HeroSection />
      </div>
      <QuickValueStrip />
      <ProblemSolution />
      <CoreFeatures />
      <LiveDemo />
      <CardMaterials />
      <Testimonials />
      <ScreenGallery />
      <MiniFAQ />
    </main>
  );
}
