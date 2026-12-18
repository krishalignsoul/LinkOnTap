import Image from "next/image";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { featuresHero } from "@/content/LandingPanel/Features/hero";
import DownloadButton from "../layout/DownloadButton";

export default function FeaturesHero() {
  return (
    <section className="feature-hero" aria-labelledby="feature-hero-title">
      <Container className="feature-hero-inner">
        <div className="feature-hero-copy">
          <h1 id="feature-hero-title">{featuresHero.headline}</h1>
          <DownloadButton label={featuresHero.download} />
        </div>
        <div className="feature-hero-visual">
          <Image src={ASSETS.images.featuresMeeting} alt="Colleagues working together around a table"
            fill preload sizes="(max-width: 760px) 92vw, (max-width: 1600px) 42vw, 640px" />
        </div>
      </Container>
    </section>
  );
}
