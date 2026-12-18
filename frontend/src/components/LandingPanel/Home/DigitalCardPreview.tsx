import { QRCodeSVG } from "qrcode.react";
import { demo, vCard } from "@/content/LandingPanel/Home/hero";

export default function DigitalCardPreview() {
  return (
    <div className="features-cards" aria-label="Sample business digital card">
      <div className="features-mini-card">
        <div className="features-cover features-mini-cover" data-business="true">
          <span className="features-mini-badge">Business</span>
        </div>
        <span className="features-avatar features-mini-avatar" aria-hidden>MP</span>
        <strong className="features-mini-name">{demo.name}</strong>
        <span className="features-mini-detail">{demo.role} · {demo.company}</span>
        <QRCodeSVG
          className="features-qr"
          size={64}
          marginSize={2}
          value={vCard}
          title="Sample contact QR code"
          fgColor="var(--color-ink)"
          bgColor="var(--color-white)"
        />
      </div>
    </div>
  );
}
