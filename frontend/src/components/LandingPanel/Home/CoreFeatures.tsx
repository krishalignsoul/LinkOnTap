import Image from "next/image";
import { ButtonLink } from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";
import { features } from "@/content/LandingPanel/Home/coreFeatures";

const cards = [
  {
    id: "card-scanner",
    image: ASSETS.icons.coreScan,
    artClass:
      "top-1/2 h-[calc(43.8cqi*600/544)] w-full -translate-y-1/2",
    ...features.scan,
  },
  {
    id: "labels-notes",
    image: ASSETS.icons.coreOrganise,
    artClass:
      "top-1/2 aspect-[800/596] w-[63%] translate-x-[11.5%] -translate-y-[52%] rotate-6",
    ...features.organise,
  },
  {
    id: "digital-cards",
    image: ASSETS.icons.coreShare,
    artClass: "bottom-0 h-[43.8cqi] w-full",
    ...features.share,
  },
];

export default function CoreFeatures() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-white pt-[clamp(72px,7.5vw,116px)] pb-[clamp(48px,5vw,80px)]"
    >
      <Container className="mb-[clamp(20px,2.5vw,32px)] flex flex-wrap items-center justify-between gap-3">
        <h2 id="features-heading" className="mb-0 text-left">{features.heading}</h2>
        <ButtonLink
          href={LANDING_ROUTES.features}
          variant="secondary"
          className="gap-2 px-3"
          rightIcon={<span aria-hidden className="text-[18px]">→</span>}
        >
          {features.explore}
        </ButtonLink>
      </Container>
      <Container className="grid grid-cols-3 gap-[clamp(4px,1.5vw,16px)] max-[960px]:grid-cols-1">
        {cards.map(({ id, image, artClass, title, description }) => (
          <Card
            key={id}
            as="article"
            id={id}
            variant="paper"
            size="none"
            width="full"
            radius="md"
            className="relative flex min-h-[clamp(230px,17.5vw,350px)] flex-col items-start justify-between gap-6 overflow-hidden border-border text-navy [container-type:inline-size] max-[960px]:min-h-[clamp(230px,52vw,400px)]"
          >
            <div className="mt-[6cqi] ml-[6cqi] w-[41%] text-left text-balance">
              <h3 className="text-[clamp(21px,6.9cqi,46px)] leading-[1.06] tracking-[-0.05em]">{title}</h3>
              <p className="mt-[clamp(8px,2.5cqi,14px)] text-[clamp(12px,3.55cqi,19px)] leading-[1.4] font-medium text-ink">
                {description}
              </p>
            </div>
            <div className={`pointer-events-none absolute right-0 ${artClass}`}>
              <Image src={image} alt="" fill unoptimized className="object-contain object-right" />
            </div>
          </Card>
        ))}
      </Container>
    </section>
  );
}
