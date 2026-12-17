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
          <DownloadButton label={hero.primary} />
          <a className="pill outline" href="#live-demo">{hero.secondary}</a>
        </div>
      </div>
      <CardIllustration />
    </section>
  );
}
