"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { demo, personalCard, vCard } from "@/constants/LandingPanel/Home/hero";

export default function DigitalCardPreview() {
  const [business, setBusiness] = useState(true);

  return (
    <div className="features-phone">
      <div role="group" aria-label="Sample card type" className="features-switcher">
        <button aria-pressed={!business} onClick={() => setBusiness(false)}>Personal</button>
        <button aria-pressed={business} onClick={() => setBusiness(true)}>Business</button>
      </div>
      <div className="features-profile" aria-live="polite">
        <div className="features-cover" data-business={business} />
        <span className="features-avatar" aria-hidden>MP</span>
        <strong className="features-name">{demo.name}</strong>
        <span className="features-details">{business ? `${demo.role} · ${demo.company}` : demo.email}</span>
        <QRCodeSVG className="features-qr" size={116} marginSize={3}
          value={business ? vCard : personalCard} title="Sample contact QR code"
          fgColor="var(--color-ink)" bgColor="var(--color-white)" />
      </div>
    </div>
  );
}
