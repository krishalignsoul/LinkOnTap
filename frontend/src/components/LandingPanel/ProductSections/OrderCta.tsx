import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import DownloadApp from "./DownloadApp";

interface OrderCtaProps {
  content: {
    action: string;
    href: string;
    download: string;
  } | {
    headline: string;
    description: string;
    action: string;
    href: string;
    galleryLabel: string;
    photos: readonly string[];
  };
}

export default function OrderCta({ content }: OrderCtaProps) {
  if ("download" in content) {
    return (
      <section id="download" className="bg-navy py-16" aria-label={content.action}>
        <Container className="flex flex-wrap items-center justify-center gap-6">
          <ButtonLink href={content.href} variant="secondary">{content.action}</ButtonLink>
          <DownloadApp label={content.download} variant="underline" />
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="order-heading" className="bg-ivory py-[clamp(56px,7vw,112px)]">
      <Container className="text-center">
        <h2 id="order-heading" className="mx-auto max-w-[24ch] text-balance">{content.headline}</h2>
        <p className="mx-auto mt-5 mb-8 max-w-[54ch] text-balance text-ink/75">{content.description}</p>
        <ButtonLink href={content.href} rightIcon={<ArrowUp aria-hidden size={18} />}>
          {content.action}
        </ButtonLink>
      </Container>
      <div
        className="logo-marquee-window mx-auto mt-[clamp(40px,5vw,80px)] max-w-[1600px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,var(--color-ink)_8%_92%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky"
        tabIndex={0}
        role="group"
        aria-label={content.galleryLabel}
      >
        <div className="logo-marquee-track flex w-max">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1} className="flex items-start gap-[clamp(14px,2vw,32px)] pr-[clamp(14px,2vw,32px)]">
              {content.photos.map(src => (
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
