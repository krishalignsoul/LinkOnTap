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
  return url ? <a className="store-badge" href={url}>{badge}</a> : <span className="store-badge">{badge}</span>;
}

export default function DownloadBanner() {
  const origin = useSiteOrigin();
  return (
    <section id="download" className="download-section" aria-labelledby="download-heading">
      <Container>
        <Card variant="paper" size="none" width="full" radius="lg" className="download-banner">
        <div className="download-art">
          <div className="download-phone" aria-hidden>
            <strong>LinkOnTap</strong>
            <div className="download-profile">
              <span>MP</span>
              <strong>{demo.name}</strong>
              <small>{demo.role}</small>
              <small>{demo.company}</small>
            </div>
            <span>Share my card</span>
          </div>
          <div className="download-qr">
            {origin && <QRCodeSVG value={origin + "/#download"} size={156} marginSize={4}
              title="LinkOnTap download options" bgColor="var(--color-white)" fgColor="var(--color-ink)" />}
          </div>
        </div>
        <div className="download-content">
          <h2 id="download-heading">{download.heading}</h2>
          <p>{stores.ios || stores.android ? download.description : download.pending}</p>
          <div className="download-stores">
            <StoreBadge platform="ios" />
            <StoreBadge platform="android" />
          </div>
        </div>
      </Card>
      </Container>
    </section>
  );
}
