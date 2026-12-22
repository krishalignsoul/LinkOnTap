import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import { orderCta } from "@/content/LandingPanel/NfcCard/orderCta";

export default function OrderCta() {
  return (
    <section aria-labelledby="nfc-order-heading" className="bg-ivory py-[clamp(56px,7vw,112px)]">
      <Container className="text-center">
        <h2 id="nfc-order-heading" className="mx-auto max-w-[24ch] text-balance">{orderCta.headline}</h2>
        <p className="mx-auto mt-5 mb-8 max-w-[54ch] text-balance text-ink/75">{orderCta.description}</p>
        <ButtonLink href={orderCta.href} rightIcon={<ArrowUp aria-hidden size={18} />}>
          {orderCta.action}
        </ButtonLink>
      </Container>
      <div
        className="logo-marquee-window mx-auto mt-[clamp(40px,5vw,80px)] max-w-[1600px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,var(--color-ink)_8%_92%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky"
        tabIndex={0}
        role="group"
        aria-label={orderCta.galleryLabel}
      >
        <div className="logo-marquee-track flex w-max">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1} className="flex items-start gap-[clamp(14px,2vw,32px)] pr-[clamp(14px,2vw,32px)]">
              {orderCta.photos.map(src => (
                <li key={src} className="relative aspect-[3/4] w-[clamp(148px,17vw,272px)] overflow-hidden rounded-[clamp(16px,1.5vw,24px)] odd:mt-[clamp(32px,5vw,80px)]">
                  <Image src={src} alt="" fill sizes="(max-width: 870px) 148px, (max-width: 1600px) 17vw, 272px" className="object-cover" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
