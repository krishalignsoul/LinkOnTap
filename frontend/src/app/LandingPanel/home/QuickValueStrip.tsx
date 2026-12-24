import { Bookmark, ScanLine, Share2, UserPlus } from "lucide-react";
import Container from "@/components/Container/Container";
import { benefits, quickValueStats } from "@/content/LandingPanel/Home/quickValueStrip";

const benefitIcons = {
  scanner: ScanLine,
  bookmark: Bookmark,
  share: Share2,
  save: UserPlus,
} as const;

export default function QuickValueStrip() {
  return (
    <section
      aria-label="LinkOnTap in numbers"
      className="relative rounded-t-[var(--panel-radius)] bg-white py-12 shadow-[0_-20px_50px_color-mix(in_srgb,var(--color-navy)_14%,transparent)] lg:py-20"
    >
      <Container>
        {/* <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3">
          {quickValueStats.map(({ value, label }) => (
            <li key={label} className="flex flex-col items-center gap-3 text-center">
              <h2 className="text-h2 leading-none font-bold tracking-[-0.05em] text-navy tabular-nums">
                {value}
              </h2>
              <h3 className="text-h3 font-semibold text-balance">{label}</h3>
            </li>
          ))}
        </ul> */}

        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-4">
          {benefits.map(({ icon, label }) => {
            const Icon = benefitIcons[icon];
            return (
              <li
                key={label}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="flex size-18 shrink-0 items-center justify-center rounded-xl bg-paper text-navy">
                  <Icon size={28} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-navy text-balance">
                  {label}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
