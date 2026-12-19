"use client";

import { QRCodeSVG } from "qrcode.react";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { stores } from "@/content/LandingPanel";
import { download } from "@/content/LandingPanel/footer";
import { demo } from "@/content/LandingPanel/Home/hero";
import { useSiteOrigin } from "./OfficialCard";

function StoreBadge({ platform }: { platform: keyof typeof stores }) {
  const apple = platform === "ios";
  const url = stores[platform];
  const badge = (
    <>
      <svg width="26" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        {apple ? (
          <path d="M17.1 1c.1 1.6-.6 3-1.5 3.9-1 1-2.2 1.5-3.5 1.4-.1-1.3.5-2.7 1.4-3.6C14.4 1.7 16 1 17.1 1ZM21 17.3c-.5 1.4-1.1 2.6-2 3.8-1 1.4-2 2.1-3.4 1.7-1-.3-1.9-.8-3.3-.8-1.3 0-2.1.4-3.2.8-1.4.5-2.4-.3-3.4-1.6C2 16.2 1.5 10 5.5 7.5c1.9-1.2 3.7-1.1 5.4-.4.7.3 1.1.5 1.6.5.9 0 2.5-1.1 4.4-1.1 1.7 0 3.2.7 4.3 2.1-3.8 2.4-3.6 6.8-.2 8.7Z"/>
        ) : (
          <path d="M3 2.5v19l9.5-9.5ZM4.4 1.6l9.1 9.3 3-3ZM4.4 22.4l12.1-6.3-3-3ZM14.6 12l3.3 3.3 3.7-2a1.5 1.5 0 0 0 0-2.6l-3.7-2Z"/>
        )}
      </svg>
      <span><small>{!url ? "Coming soon on" : apple ? "Download on the" : "Get it on"}</small>
        {apple ? "App Store" : "Google Play"}
      </span>
    </>
  );
  const cls =
    "flex items-center justify-center gap-[9px] max-[560px]:gap-[5px] rounded-[11px] border border-sky bg-ink px-[14px] py-[10px] max-[560px]:px-[7px] max-[560px]:py-[9px] text-[18px] max-[560px]:text-[14px] font-semibold leading-[1.15] tracking-[-0.035em] text-white [&_small]:block [&_small]:text-[10px] max-[560px]:[&_small]:text-[9px] [&_small]:font-medium [&_small]:tracking-normal [&_svg]:max-[560px]:w-[20px]";
  return url ? (
    <a className={`${cls} transition-colors hover:bg-white hover:text-ink`} href={url}>
      {badge}
    </a>
  ) : (
    <span className={cls}>{badge}</span>
  );
}

export default function DownloadBanner() {
  const origin = useSiteOrigin();
  return (
    <section
      id="download"
      className="pt-[56px] [background:linear-gradient(var(--color-white)_68%,var(--color-navy)_68%)]"
      aria-labelledby="download-heading"
    >
      <Container>
        <Card
          variant="paper"
          size="none"
          width="full"
          radius="lg"
          className="grid grid-cols-[46%_1fr] items-center max-[780px]:grid-cols-1"
        >
          <div className="relative h-[330px] w-[min(90%,400px)] self-end justify-self-center max-[780px]:h-[264px] max-[780px]:max-w-[330px]">
            <div
              className="absolute bottom-[34px] left-[6%] h-[348px] w-[200px] -rotate-10 rounded-[32px] border-[6px] border-ink bg-ivory px-[12px] pt-[38px] pb-[15px] text-center text-navy shadow-[0_18px_28px_-10px_color-mix(in_srgb,var(--color-navy)_28%,transparent)] before:absolute before:inset-[10px_34%_auto] before:h-[12px] before:rounded-[20px] before:bg-ink before:content-[''] min-[781px]:max-[1000px]:bottom-[18px] min-[781px]:max-[1000px]:left-[3%] min-[781px]:max-[1000px]:origin-left min-[781px]:max-[1000px]:scale-[0.82] max-[780px]:bottom-[8px] max-[780px]:left-[12%] max-[780px]:origin-bottom-left max-[780px]:scale-[0.78]"
              aria-hidden
            >
              <strong>LinkOnTap</strong>
              <div className="my-[12px] grid justify-items-center rounded-[16px] px-0 pt-[30px] pb-[24px] [background:linear-gradient(var(--color-sky)_32%,var(--color-white)_32%)]">
                <span className="mb-[8px] grid h-[60px] w-[60px] place-items-center rounded-full border-[3px] border-white bg-navy font-bold text-white">
                  MP
                </span>
                <strong>{demo.name}</strong>
                <small className="text-[11px]">{demo.role}</small>
                <small className="text-[11px]">{demo.company}</small>
              </div>
              <span className="block rounded-[22px] bg-navy p-[10px] text-[12px] font-semibold text-white">
                Share my card
              </span>
            </div>
            <div className="absolute right-[5%] bottom-[14%] aspect-square w-[min(48%,166px)] rounded-[18px] bg-white p-[5px] shadow-[0_12px_32px_-12px_color-mix(in_srgb,var(--color-navy)_28%,transparent)] [&_svg]:h-auto [&_svg]:w-full min-[781px]:max-[1000px]:right-[1%] min-[781px]:max-[1000px]:w-[42%] max-[780px]:bottom-[8%] max-[780px]:w-[42%]">
              {origin && (
                <QRCodeSVG
                  value={origin + "/#download"}
                  size={156}
                  marginSize={4}
                  title="LinkOnTap download options"
                  bgColor="var(--color-white)"
                  fgColor="var(--color-ink)"
                />
              )}
            </div>
          </div>
          <div className="py-[48px] pr-[10%] pl-0 max-[780px]:px-[6%] max-[780px]:pt-[18px] max-[780px]:pb-[36px] max-[780px]:text-center">
            <h2
              id="download-heading"
              className="text-[length:var(--font-size-title-download,clamp(30px,3vw,44px))] leading-[1.12] text-inherit text-balance"
            >
              {download.heading}
            </h2>
            <p className="mt-[20px] mb-[26px] text-[length:var(--font-size-desc-download,16px)] text-ink max-[780px]:text-balance">
              {stores.ios || stores.android ? download.description : download.pending}
            </p>
            <div className="flex flex-wrap gap-[12px] max-[780px]:justify-center max-[560px]:gap-[7px]">
              <StoreBadge platform="ios" />
              <StoreBadge platform="android" />
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
