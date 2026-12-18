import { ButtonLink } from "@/components/common/Button/Button";
import { hero } from "@/constants/LandingPanel/Home/hero";
import DownloadButton from "../layout/DownloadButton";
import CardIllustration from "./CardIllustration";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="copy">
        <h1>{hero.headline.map(line => <span key={line}>{line} </span>)}</h1>
        <p>{hero.description}</p>
        <div className="actions">
          <DownloadButton label={hero.primary} variant="primary" size="lg" />
          <ButtonLink variant="outlined" size="lg" href="#live-demo">{hero.secondary}</ButtonLink>
        </div>
      </div>
      <CardIllustration />
    </section>
  );
}
