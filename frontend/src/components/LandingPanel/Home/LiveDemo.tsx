"use client";

import { QRCodeSVG } from "qrcode.react";
import { ButtonLink } from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { cardPreviewUrl, contact, contactDownload, liveDemo } from "@/content/LandingPanel/Home/liveDemo";
import OfficialCard, { useSiteOrigin } from "./OfficialCard";

export default function LiveDemo() {
  const origin = useSiteOrigin();
  const url = cardPreviewUrl(origin);

  return (
    <section id="live-demo" aria-labelledby="demo-title" className="live-demo-section">
      <Container>
        <Card variant="ivory" size="xl" width="full" radius="xl" className="live-demo-panel">
        <div className="live-demo-copy">
          <span className="live-demo-badge">
            <span className="live-demo-dot" />{liveDemo.badge}
          </span>
          <h2 id="demo-title" className="live-demo-title">{liveDemo.headline}</h2>
          <p className="live-demo-description">{liveDemo.description} <strong className="live-demo-save-label">{contact.save}</strong>.</p>
          <div className="live-demo-buttons">
            <ButtonLink variant="primary" size="md" {...contactDownload(origin)}>{contact.save}</ButtonLink>
            <ButtonLink
              variant="outlined"
              size="md"
              className="live-demo-preview"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              rightIcon={(
                <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden>
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              )}
            >
              {liveDemo.preview}
            </ButtonLink>
          </div>
        </div>
        <div className="live-demo-visual">
          <div className="live-demo-phone">
            <span className="live-demo-notch" />
            <OfficialCard />
          </div>
          <figure className="live-demo-qr">
            <div className="live-demo-qr-frame">
              {(origin || liveDemo.cardUrl) && (
                <QRCodeSVG title={contact.name} value={url} size={176} className="live-demo-code" marginSize={4}
                  fgColor="var(--color-ink)" bgColor="var(--color-white)" />
              )}
            </div>
            <figcaption className="live-demo-caption">{liveDemo.caption}</figcaption>
          </figure>
          <div className="live-demo-nfc" aria-hidden>
            <span className="live-demo-brand">LinkOnTap</span>
            <div className="live-demo-footer">
              <span className="live-demo-nfc-label">NFC</span>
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
