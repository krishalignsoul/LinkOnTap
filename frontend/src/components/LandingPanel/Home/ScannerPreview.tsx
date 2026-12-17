import { demo } from "@/constants/LandingPanel/Home/hero";

export default function ScannerPreview() {
  return (
    <div className="features-scanner" aria-hidden>
      <div className="features-paper">
        <strong>{demo.company}</strong>
        <span>{demo.name} · {demo.role}</span>
        <span>{demo.email}</span>
      </div>
      <svg viewBox="0 0 270 138" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M2 24V9Q2 2 9 2H24M246 2H261Q268 2 268 9V24M268 114V129Q268 136 261 136H246M24 136H9Q2 136 2 129V114"/>
        <path d="M6 67H264" stroke="var(--color-sky)" />
      </svg>
    </div>
  );
}
