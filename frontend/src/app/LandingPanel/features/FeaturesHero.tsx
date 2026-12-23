import Image from "next/image";
import Container from "@/components/Container/Container";
import { ASSETS } from "@/constants/assets";
import { featuresHero } from "@/content/LandingPanel/Features/hero";
import DownloadButton from "@/app/LandingPanel/layout/DownloadButton";

export default function FeaturesHero() {
  return (
    <section
      className="bg-white py-[clamp(40px,5vw,88px)]"
      aria-labelledby="feature-hero-title"
    >
      <Container className="grid grid-cols-2 items-center gap-[clamp(40px,6vw,110px)] max-[760px]:grid-cols-1 max-[760px]:gap-[32px]">
        <div>
          <h1
            id="feature-hero-title"
            className="mb-[clamp(26px,2.6vw,44px)] text-[length:var(--font-size-title-page-hero,clamp(38px,4.3vw,72px))] leading-[1.06] text-balance max-[760px]:text-[length:var(--font-size-title-page-hero-mobile,clamp(32px,8.5vw,52px))]"
          >
            {featuresHero.headline}
          </h1>
          <DownloadButton label={featuresHero.download} />
        </div>
        <div className="group relative aspect-[1.04] min-h-full w-full overflow-hidden rounded-[clamp(20px,2.5vw,42px)] max-[760px]:aspect-[1.18] max-[760px]:min-h-0">
          <Image
            src={ASSETS.images.featuresMeeting}
            alt="Colleagues working together around a table"
            fill
            preload
            sizes="(max-width: 760px) 92vw, (max-width: 1600px) 42vw, 640px"
            className="object-cover object-[50%_54%] transition-transform duration-[450ms] ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
          />
        </div>
      </Container>
    </section>
  );
}
