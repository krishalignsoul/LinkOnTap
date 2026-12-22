"use client";

import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import OfficialCard, { useSiteOrigin } from "@/components/LandingPanel/Home/OfficialCard";
import { cardPreviewUrl, contact, liveDemo } from "@/content/LandingPanel/Home/liveDemo";
import DownloadApp from "./DownloadApp";

interface SpotlightProps {
  content: {
    badge: string;
    headline: string;
    description: string;
  } & ({ image: string; download: string } | { preview: string; caption: string });
}

export default function ProductSpotlight({ content }: SpotlightProps) {
  const origin = useSiteOrigin();
  const url = cardPreviewUrl(origin) + (liveDemo.cardUrl ? "" : "#save-our-contact");

  return (
    <section id={"image" in content ? "organiser" : "live-demo"} className="bg-ivory py-[clamp(56px,7vw,112px)]">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold tracking-widest text-navy">
            <span className="size-2 rounded-full bg-sky" />{content.badge}
          </span>
          <h2 className="mt-5 text-balance">{content.headline}</h2>
          <p className="my-7 max-w-[55ch]">{content.description}</p>
          {"image" in content ? (
            <DownloadApp variant="outlined" label={content.download} />
          ) : (
            <ButtonLink variant="outlined" href={url} target="_blank" rel="noopener noreferrer">{content.preview}</ButtonLink>
          )}
        </div>
        {"image" in content ? (
          <Image src={content.image} width={800} height={596} alt="" className="mx-auto h-auto w-full max-w-xl" />
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-5">
            <div className="w-full max-w-[270px] rounded-[39px] bg-ink p-[7px] shadow-xl">
              <OfficialCard />
            </div>
            <figure className="w-44 rounded-2xl bg-white p-2 shadow-lg">
              <div className="aspect-square">
                {(origin || liveDemo.cardUrl) && <QRCodeSVG title={contact.name} value={url} size={160} marginSize={4} />}
              </div>
              <figcaption className="pb-2 text-center text-xs font-semibold text-balance text-navy">{content.caption}</figcaption>
            </figure>
          </div>
        )}
      </Container>
    </section>
  );
}
