import { demo } from "@/content/LandingPanel/Home/hero";

export default function ScannerPreview() {
  return (
    <div className="relative my-auto grid aspect-[270/138] w-[min(100%,240px)] place-items-center [&_svg]:absolute [&_svg]:inset-0" aria-hidden>
      <div className="flex h-[80%] w-[83%] -rotate-5 flex-col justify-center rounded-[10px] px-[7%] pr-[6%] text-preview-tiny text-white shadow-[0_8px_16px_color-mix(in_srgb,var(--color-navy)_18%,transparent)] [background:radial-gradient(circle_at_104%_10%,var(--color-sky)_32%,transparent_32.5%),var(--color-navy)]">
        <strong className="mb-3 text-body">{demo.company}</strong>
        <span className="truncate">{demo.name} · {demo.role}</span>
        <span className="truncate">{demo.email}</span>
      </div>
      <svg viewBox="0 0 270 138" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M2 24V9Q2 2 9 2H24M246 2H261Q268 2 268 9V24M268 114V129Q268 136 261 136H246M24 136H9Q2 136 2 129V114"/>
        <path d="M6 67H264" stroke="var(--color-sky)" />
      </svg>
    </div>
  );
}
