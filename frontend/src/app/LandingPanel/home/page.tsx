import HeroSection from "@/components/LandingPanel/Home/HeroSection";
import QuickValueStrip from "@/components/LandingPanel/Home/QuickValueStrip";
import LiveDemo from "@/components/LandingPanel/Home/LiveDemo";
import ProblemSolution from "@/components/LandingPanel/Home/ProblemSolution";
import CoreFeatures from "@/components/LandingPanel/Home/CoreFeatures";
import HowItWorks from "@/components/LandingPanel/Home/HowItWorks";
import ScreenGallery from "@/components/LandingPanel/Home/ScreenGallery";
import Testimonials from "@/components/LandingPanel/Home/Testimonials";
import MiniFAQ from "@/components/LandingPanel/Home/MiniFAQ";

export default function Home() {
  return (
    <main id="home">
      <div className="hero-frame">
        <HeroSection />
      </div>
      <QuickValueStrip />
      <LiveDemo />
      <ProblemSolution />
      <CoreFeatures />
      <HowItWorks />
      <ScreenGallery />
      <Testimonials />
      <MiniFAQ />
    </main>
  );
}
