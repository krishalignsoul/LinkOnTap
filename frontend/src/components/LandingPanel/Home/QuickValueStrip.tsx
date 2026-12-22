import Container from "@/components/common/Container/Container";
import { quickValueStats } from "@/content/LandingPanel/Home/quickValueStrip";

export default function QuickValueStrip() {
  return (
    <section
      aria-label="LinkOnTap in numbers"
      className="relative rounded-t-[var(--panel-radius)] bg-white py-12 lg:py-20"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {quickValueStats.map(({ value, label }) => (
            <li key={label} className="flex flex-col items-center gap-3 text-center">
              <span className="text-[clamp(32px,4vw,60px)] leading-none font-bold tracking-[-0.05em] text-navy tabular-nums">
                {value}
              </span>
              <span className="text-sm font-semibold text-balance lg:text-lg">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
