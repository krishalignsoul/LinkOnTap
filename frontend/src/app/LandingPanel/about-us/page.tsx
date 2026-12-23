import AboutPainPoints from "./AboutPainPoints";
import Founders from "./Founders";
import MissionVision from "./MissionVision";
import OriginStory from "./OriginStory";

export const metadata = { title: "About Us | LinkOnTap" };

export default function AboutUsPage() {
  return (
    <main className="bg-ivory">
      <AboutPainPoints />
      <MissionVision />
      <OriginStory />
      <Founders />
    </main>
  );
}
