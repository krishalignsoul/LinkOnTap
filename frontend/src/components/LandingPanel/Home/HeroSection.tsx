import Image from "next/image";
import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { hero } from "@/content/LandingPanel/Home/hero";
import DownloadButton from "../layout/DownloadButton";

export default function HeroSection() {
  return (
    <section className="hero sticky top-[clamp(72px,5.6vw,94px)] flex min-h-[var(--hero-height)] items-center max-[960px]:portrait:items-start max-[760px]:top-[66px] max-[559px]:items-start">
      <Container>
        <div className="copy relative z-[1] w-[min(75%,920px)] pt-[40px] pb-[88px] max-[960px]:w-[56%] max-[960px]:portrait:w-full max-[960px]:portrait:pt-[clamp(14px,3.2dvh,40px)] max-[960px]:portrait:pb-0 max-[559px]:w-full max-[559px]:pt-[clamp(14px,3.2dvh,40px)] max-[559px]:pb-0">
          <h1 className="text-[length:var(--font-size-title-hero-fallback,min(4.05vw,82px))] leading-[1.09] tracking-[-0.05em] text-navy min-[961px]:text-[length:var(--font-size-title-hero,min(3.7vw,8dvh,74px))] max-[960px]:text-[4.35vw] max-[960px]:portrait:text-[length:var(--font-size-title-hero-mobile,clamp(25px,8.2vw,46px))] max-[960px]:portrait:leading-[1.05] max-[960px]:portrait:tracking-[-0.045em] max-[559px]:text-[length:var(--font-size-title-hero-mobile,clamp(25px,8.2vw,46px))] max-[559px]:leading-[1.05] max-[559px]:tracking-[-0.045em]">
            {hero.headline.map(line => <span key={line} className="block">{line} </span>)}
          </h1>
          <p className="my-[1.6em] mb-[2em] max-w-[min(39vw,650px)] min-[961px]:text-[length:var(--font-size-desc-hero,clamp(17px,min(1.35vw,3dvh),24px))] max-[960px]:max-w-[46vw] max-[960px]:portrait:my-[clamp(10px,2dvh,22px)] max-[960px]:portrait:mb-[clamp(14px,2.4dvh,26px)] max-[960px]:portrait:max-w-[min(84vw,460px)] max-[960px]:portrait:text-[length:var(--font-size-desc-hero-mobile,clamp(12.5px,3.45vw,17px))] max-[960px]:portrait:leading-[1.4] max-[559px]:my-[clamp(10px,2dvh,22px)] max-[559px]:mb-[clamp(14px,2.4dvh,26px)] max-[559px]:max-w-[min(84vw,460px)] max-[559px]:text-[length:var(--font-size-desc-hero-mobile,clamp(12.5px,3.45vw,17px))] max-[559px]:leading-[1.4]">
            {hero.description}
          </p>
          <div className="actions flex flex-wrap items-center gap-[12px] max-[960px]:portrait:gap-[10px] max-[559px]:gap-[10px]">
            <DownloadButton label={hero.primary} variant="primary" />
            <ButtonLink variant="outlined" href={ROUTES.liveDemo}>{hero.secondary}</ButtonLink>
          </div>
        </div>
      </Container>
      <Image
        src={ASSETS.images.heroScanner}
        alt="A scanned paper business card alongside a phone displaying a digital card"
        width={615}
        height={800}
        preload
        className="art pointer-events-none absolute -right-[2px] -bottom-[1px] h-auto w-[min(48%,calc((var(--hero-height)-clamp(24px,4vw,64px))*615/800))] max-[960px]:portrait:bottom-0 max-[960px]:portrait:w-[min(74%,35dvh)] max-[559px]:bottom-0 max-[559px]:w-[min(74%,35dvh)]"
      />
    </section>
  );
}
