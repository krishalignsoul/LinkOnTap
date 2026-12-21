"use client";

import { QRCodeSVG } from "qrcode.react";
import { ButtonLink } from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import OfficialCard, { useSiteOrigin } from "@/components/LandingPanel/Home/OfficialCard";
import { cardPreviewUrl, contact, liveDemo } from "@/content/LandingPanel/Home/liveDemo";
import { saveOurContact } from "@/content/LandingPanel/Contact/saveOurContact";

export default function SaveOurContact() {
  const origin = useSiteOrigin();
  const url = cardPreviewUrl(origin);

  return (
    <section
      id="save-our-contact"
      aria-labelledby="save-our-contact-title"
      className="bg-white py-[clamp(56px,6vw,96px)]"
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
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold tracking-widest text-navy">
              <span className="size-2 rounded-full bg-sky" />
              {saveOurContact.badge}
            </span>
            <h2 id="save-our-contact-title" className="mt-5 text-balance">
              {saveOurContact.headline}
            </h2>
            <p className="my-7 max-[580px]:text-[length:var(--font-size-desc-faq,16px)]">
              {saveOurContact.description}
            </p>
            <div className="flex flex-wrap gap-[12px] max-[960px]:justify-center">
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
                {saveOurContact.previewLabel}
              </ButtonLink>
            </div>
          </div>

          <div className="relative flex justify-end pt-[38px] pr-[9%] pb-[94px] pl-0 max-[1120px]:pr-[5%] max-[960px]:m-auto max-[960px]:w-[min(100%,500px)] max-[960px]:pr-[8%] max-[580px]:pt-[62px] max-[580px]:pr-[5%] max-[580px]:pb-[80px] max-[360px]:pr-0 max-[360px]:pb-[64px]">
            <div className="relative w-[270px] rounded-[39px] bg-ink p-[7px] shadow-[0_22px_38px_color-mix(in_srgb,var(--color-navy)_24%,transparent)] max-[1120px]:w-[255px] max-[580px]:w-[clamp(202px,70%,255px)] max-[580px]:[&_a]:px-0 max-[580px]:[&_h3]:text-[clamp(15px,4.2vw,20px)]">
              <span className="absolute top-4 left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-ink" />
              <OfficialCard />
            </div>
            <figure className="absolute top-0 left-[7%] w-[min(35%,180px)] rounded-[20px] bg-white px-[6px] pt-[6px] pb-0 shadow-[0_12px_28px_color-mix(in_srgb,var(--color-navy)_18%,transparent)] max-[580px]:left-0 max-[580px]:w-[clamp(108px,36%,158px)] max-[580px]:overflow-hidden max-[580px]:rounded-[14px] max-[580px]:p-0 max-[360px]:-left-[3%]">
              <div className="aspect-square">
                {(origin || liveDemo.cardUrl) && (
                  <QRCodeSVG
                    title={contact.name}
                    value={url}
                    size={176}
                    className="size-full"
                    marginSize={4}
                    fgColor="var(--color-ink)"
                    bgColor="var(--color-white)"
                  />
                )}
              </div>
              <figcaption className="px-2 pb-4 text-center text-xs font-semibold text-balance text-navy max-[580px]:px-[6px] max-[580px]:pb-[10px] max-[580px]:text-[11px] max-[580px]:leading-[1.3]">
                {liveDemo.caption}
              </figcaption>
            </figure>
            <div
              className="pointer-events-none absolute right-0 bottom-0 flex aspect-[1.65] w-[170px] -rotate-8 flex-col justify-between rounded-[14px] p-[14px] text-white shadow-[0_12px_28px_color-mix(in_srgb,var(--color-navy)_18%,transparent)] [background:radial-gradient(circle_at_92%_110%,var(--color-sky)_0_32%,transparent_33%),var(--color-navy)] max-[580px]:w-[clamp(122px,42%,155px)] max-[580px]:p-[10px] max-[580px]:text-[14px]"
              aria-hidden
            >
              <span className="font-bold tracking-tight">LinkOnTap</span>
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-widest">NFC</span>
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
