"use client";

import { ButtonLink } from "@/components/Button/Button";
import Card from "@/components/Card/Card";
import Container from "@/components/Container/Container";
import { cardPreviewUrl, contact, contactDownload } from "@/content/LandingPanel/Home/liveDemo";
import { useSiteOrigin } from "@/app/LandingPanel/home/OfficialCard";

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
      className="grid min-h-[calc(100svh-clamp(72px,5.6vw,94px))] mt-5 items-center bg-white pt-[clamp(24px,calc(20svh-120px),64px)] pb-[clamp(20px,3vw,40px)] max-[760px]:min-h-[calc(100svh-66px)]"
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
            <h2 id="demo-title" className="text-title mt-5 text-balance">{content.headline}</h2>
            <p className="my-7">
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

          <figure className="relative mx-auto w-full max-w-[350px] overflow-hidden rounded-[24px] bg-ink shadow-[0_22px_38px_color-mix(in_srgb,var(--color-navy)_24%,transparent)]">
            <video
              src="/LandingPanel/videos/linkontap-intro.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls
              aria-label={content.caption}
              className="block h-auto w-full object-cover"
            />
          </figure>
        </Card>
      </Container>
    </section>
  );
}
