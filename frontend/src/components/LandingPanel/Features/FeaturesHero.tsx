import Link from "next/link";
import Image from "next/image";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { featuresHero } from "@/content/LandingPanel/Features/hero";
import DownloadButton from "../layout/DownloadButton";

export default function FeaturesHero() {
  return (
    <section className="feature-hero" aria-labelledby="feature-hero-title">
      <Container size="xl" className="feature-hero-inner">
        <div className="feature-hero-copy">
          <div className="feature-hero-label">{featuresHero.label}</div>
          <h1 id="feature-hero-title">{featuresHero.headline}</h1>
          <ul className="feature-hero-jumps" aria-label="Jump to a feature">
            {featuresHero.jumps.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
          <DownloadButton label={featuresHero.download} />
        </div>
        <div className="feature-hero-visual">
          <Image src={ASSETS.images.featuresMeeting} alt="Colleagues working together around a table"
            fill preload sizes="(max-width: 760px) 92vw, (max-width: 1600px) 42vw, 640px" />
          <Link href={ROUTES.liveDemo} aria-label={featuresHero.demo}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M5 19 19 5M6 5h13v13" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}
