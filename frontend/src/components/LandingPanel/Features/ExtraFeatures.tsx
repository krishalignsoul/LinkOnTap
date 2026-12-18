import Image from "next/image";
import Container from "@/components/common/Container/Container";
import { extraFeatures } from "@/constants/LandingPanel/Features/extraFeatures";

export default function ExtraFeatures() {
  return (
    <section className="extra-features" aria-labelledby="extra-features-title">
      <Container size="lg" className="extra-features-grid">
        <h2 id="extra-features-title">{extraFeatures.heading}</h2>
        {extraFeatures.tiles.map(({ label, photo, icon }) => (
          <figure key={photo}>
            <Image src={`/LandingPanel/images/${photo}.jpg`} alt="" fill
              sizes="(max-width: 480px) 90vw, (max-width: 820px) 44vw, (max-width: 1400px) 28vw, 392px" />
            <figcaption>
              <svg aria-hidden width="21" height="21" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              {label}
            </figcaption>
          </figure>
        ))}
      </Container>
    </section>
  );
}
