import HeroSection from "./HeroSection";
import QuickValueStrip from "./QuickValueStrip";
import LiveDemo from "./LiveDemo";
import ProblemSolution from "./ProblemSolution";
import CoreFeatures from "./CoreFeatures";
import HowItWorks from "./HowItWorks";
import ScreenGallery from "./ScreenGallery";
import CardMaterials from "./CardMaterials";
import Testimonials from "./Testimonials";
import MiniFAQ from "./MiniFAQ";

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
