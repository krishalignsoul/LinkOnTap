"use client";

import { QRCodeSVG } from "qrcode.react";
import { ButtonLink } from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { cardPreviewUrl, contact, contactDownload, liveDemo } from "@/content/LandingPanel/Home/liveDemo";
import OfficialCard, { useSiteOrigin } from "@/components/LandingPanel/Home/OfficialCard";

interface LiveDemoProps {
  content: {
    headline: string;
    description: string;
    preview: string;
    caption: string;
  };
}

export default function LiveDemo({ content }: LiveDemoProps) {
  const origin = useSiteOrigin();
  const url = cardPreviewUrl(origin);

  return (
    <section
      id="live-demo"
      aria-labelledby="demo-title"
      className="grid min-h-[calc(100svh-clamp(72px,5.6vw,94px))] items-center bg-white pt-[clamp(24px,calc(20svh-120px),64px)] pb-[clamp(56px,6vw,96px)] max-[760px]:min-h-[calc(100svh-66px)]"
    >
      <Container>
        <Card
          variant="ivory"
          size="xl"
          width="full"
          radius="xl"
          className="grid grid-cols-[1fr_min(44vw,520px)] items-center gap-[min(3vw,56px)] max-[960px]:grid-cols-1 max-[960px]:gap-[40px]"
        >
          <div className="max-w-[560px] max-[960px]:m-auto max-[960px]:text-center">
            <h2 id="demo-title" className="mt-5 text-balance">{content.headline}</h2>
            <p className="my-7 max-[580px]:text-[length:var(--font-size-desc-faq,16px)]">
              {content.description} <strong className="whitespace-nowrap">{contact.save}</strong>.
            </p>
            <div className="flex flex-wrap gap-[12px] max-[960px]:justify-center">
              <ButtonLink variant="primary" {...contactDownload(origin)}>{contact.save}</ButtonLink>
              <ButtonLink
                variant="outlined"
                className="gap-2"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                rightIcon={(
                  <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden>
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                )}
              >
                {content.preview}
              </ButtonLink>
            </div>
          </div>
          <div className="relative flex justify-end pt-[38px] pr-[9%] pb-[94px] pl-0 max-[1120px]:pr-[5%] max-[960px]:m-auto max-[960px]:w-[min(100%,500px)] max-[960px]:pr-[8%] max-[580px]:max-w-[360px] max-[580px]:flex-col max-[580px]:items-center max-[580px]:p-0">
            <div className="relative w-[270px] rounded-[39px] bg-ink p-[7px] shadow-[0_22px_38px_color-mix(in_srgb,var(--color-navy)_24%,transparent)] max-[1120px]:w-[255px] max-[580px]:w-full max-[580px]:max-w-[270px] max-[580px]:p-[6px] max-[580px]:[&_a]:px-0 max-[580px]:[&_h3]:text-[clamp(15px,4.2vw,20px)]">
              <span className="absolute top-4 left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-ink" />
              <OfficialCard />
            </div>
            <figure className="absolute top-0 left-[7%] w-[min(35%,180px)] rounded-[20px] bg-white px-[6px] pt-[6px] pb-0 shadow-[0_12px_28px_color-mix(in_srgb,var(--color-navy)_18%,transparent)] max-[580px]:static max-[580px]:z-10 max-[580px]:order-first max-[580px]:-mb-12 max-[580px]:w-[120px] max-[580px]:self-start max-[580px]:overflow-hidden max-[580px]:rounded-[14px] max-[580px]:p-0">
              <div className="aspect-square">
                {(origin || liveDemo.cardUrl) && (
                  <QRCodeSVG title={contact.name} value={url} size={176} className="size-full" marginSize={4}
                    fgColor="var(--color-ink)" bgColor="var(--color-white)" />
                )}
              </div>
              <figcaption className="px-2 pb-4 text-center text-xs font-semibold text-balance text-navy max-[580px]:px-[6px] max-[580px]:pb-[10px] max-[580px]:text-[11px] max-[580px]:leading-[1.3]">
                {content.caption}
              </figcaption>
            </figure>
            <div
              className="pointer-events-none absolute right-0 bottom-0 flex aspect-[1.65] w-[170px] -rotate-8 flex-col justify-between rounded-[14px] p-[14px] text-white shadow-[0_12px_28px_color-mix(in_srgb,var(--color-navy)_18%,transparent)] [background:radial-gradient(circle_at_92%_110%,var(--color-sky)_0_32%,transparent_33%),var(--color-navy)] max-[580px]:static max-[580px]:-mt-3 max-[580px]:mb-2 max-[580px]:w-[132px] max-[580px]:self-end max-[580px]:p-[10px] max-[580px]:text-[14px]"
              aria-hidden
            >
              <span className="font-bold tracking-tight">{liveDemo.brand}</span>
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-widest">{liveDemo.cardLabel}</span>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 10q2 3 0 6M9 7q4 6 0 12M13 4q6 9 0 18M17 1q8 12 0 24" />
                </svg>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
