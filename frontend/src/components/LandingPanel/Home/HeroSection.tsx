import Image from "next/image";
import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { hero } from "@/content/LandingPanel/Home/hero";
import DownloadButton from "../layout/DownloadButton";

export default function HeroSection() {
  return (
    <section className="hero">
      <Container>
        <div className="copy">
          <h1>{hero.headline.map(line => <span key={line}>{line} </span>)}</h1>
          <p>{hero.description}</p>
          <div className="actions">
            <DownloadButton label={hero.primary} variant="primary" size="lg" />
            <ButtonLink variant="outlined" size="lg" href={ROUTES.liveDemo}>{hero.secondary}</ButtonLink>
          </div>
        </div>
      </Container>
      <Image
        src={ASSETS.images.heroScanner}
        alt="A scanned paper business card alongside a phone displaying a digital card"
        width={573}
        height={748}
        preload
        className="art"
      />
    </section>
  );
}
