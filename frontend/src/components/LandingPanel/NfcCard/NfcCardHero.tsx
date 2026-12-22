import Image from "next/image";
import { Wifi } from "lucide-react";
import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import { nfcCardHero } from "@/content/LandingPanel/NfcCard/hero";

function PhotoWall() {
  // The wall is centred in the 57.5% track. Extend only its last column to the viewport edge.
  return (
    <div aria-hidden className="grid aspect-[560/847] max-h-[var(--hero-height)] w-full max-w-[560px] max-[760px]:portrait:aspect-auto max-[760px]:portrait:h-0 max-[760px]:portrait:min-h-full grid-cols-[39.107%_39.107%_max(39.107%,calc(50vw-21.25cqw-2.0125vw-32.5%))] max-[760px]:landscape:grid-cols-[repeat(3,39.107%)] max-[760px]:portrait:grid-cols-[39.107%_39.107%_calc(50vw-32.5%)] grid-rows-[160fr_219fr_219fr_219fr] gap-x-[2.143%] gap-y-[1.417%] justify-self-center">
      {nfcCardHero.photos.map((src, index) => (
        <div
          key={src}
          className={`relative overflow-hidden rounded-[clamp(10px,1.5vw,20px)] ${index === 0 ? "col-span-2 row-span-2 col-start-1 row-start-2" : "min-h-0"}`}
        >
          <Image
            src={src}
            alt=""
            fill
            preload={index === 0}
            sizes={index === 0 ? "(max-width: 760px) 71vw, 450px" : "(max-width: 760px) 35vw, (max-width: 1440px) 219px, 22vw"}
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export default function NfcCardHero() {
  return (
    <section className="overflow-hidden bg-white [--hero-height:calc(100dvh-clamp(72px,5.6vw,94px))] max-[760px]:[--hero-height:calc(100dvh-66px)]" aria-labelledby="nfc-card-title">
      <Container className="grid [container-type:inline-size] min-h-[var(--hero-height)] grid-cols-[0.85fr_1.15fr] items-center gap-[7vw] max-[760px]:portrait:grid-cols-1 max-[760px]:portrait:grid-rows-[auto_minmax(140px,1fr)] max-[760px]:gap-4 max-[760px]:landscape:grid-cols-[1.15fr_0.85fr] max-[760px]:portrait:pt-[clamp(16px,3dvh,32px)]">
        <div className="py-[clamp(12px,3dvh,40px)] max-[760px]:py-0">
          <div className="mb-5 flex items-center gap-2 text-sm font-bold text-navy max-[760px]:mb-2 [@media(max-height:590px)_and_(orientation:landscape)]:mb-1">
            <Wifi className="rotate-90" aria-hidden size={20} />
            {nfcCardHero.eyebrow}
          </div>
          <h1
            id="nfc-card-title"
            className="text-[length:var(--font-size-title-page-hero,clamp(36px,min(4.3vw,8dvh),72px))] leading-[1.06] text-balance max-[760px]:portrait:text-[length:var(--font-size-title-page-hero-mobile,clamp(32px,8.5vw,52px))] [@media(max-height:590px)_and_(orientation:landscape)]:text-[clamp(22px,6.8dvh,32px)]"
          >
            {nfcCardHero.headline}
          </h1>
          <p className="mt-5 mb-3 max-w-[40ch] text-[clamp(16px,1.3vw,21px)] leading-relaxed max-[760px]:my-2 max-[760px]:leading-snug [@media(max-height:590px)_and_(orientation:landscape)]:my-2 [@media(max-height:590px)_and_(orientation:landscape)]:text-[13px] [@media(max-height:590px)_and_(orientation:landscape)]:leading-snug">{nfcCardHero.description}</p>
          <p className="mb-8 text-base font-semibold text-navy max-[760px]:mb-4 max-[760px]:text-sm [@media(max-height:590px)_and_(orientation:landscape)]:mb-2 [@media(max-height:590px)_and_(orientation:landscape)]:text-xs">{nfcCardHero.included}</p>
          <div className="flex flex-wrap gap-3 max-[960px]:[&_a]:h-11 max-[960px]:[&_a]:px-3 max-[960px]:[&_a]:text-xs">
            <ButtonLink href="#materials" className="w-auto px-6">{nfcCardHero.order}</ButtonLink>
            <ButtonLink href="#how-it-works" variant="outlined" className="w-auto px-6">{nfcCardHero.howItWorks}</ButtonLink>
          </div>
        </div>
        <PhotoWall />
      </Container>
    </section>
  );
}
