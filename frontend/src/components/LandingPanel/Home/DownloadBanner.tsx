import Image from "next/image";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { stores } from "@/content/LandingPanel";
import { download } from "@/content/LandingPanel/footer";

export function StoreBadge({ platform }: { platform: keyof typeof stores }) {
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
          <div className="relative flex w-full items-end justify-center self-end justify-self-center px-4 pt-6 sm:px-6 max-[780px]:max-w-[380px]">
            <Image
              src={ASSETS.icons.finalCta}
              alt="LinkOnTap mobile app digital business card and QR code preview"
              width={2246}
              height={1434}
              className="h-auto w-full object-contain object-bottom"
            />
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
