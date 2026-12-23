import Container from "@/components/Container/Container";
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
              <h2 className="text-h2 leading-none font-bold tracking-[-0.05em] text-navy tabular-nums">
                {value}
              </h2>
              <h3 className="text-h3 font-semibold text-balance">{label}</h3>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
