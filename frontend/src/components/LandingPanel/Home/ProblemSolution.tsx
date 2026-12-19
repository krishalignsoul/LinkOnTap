import Image from "next/image";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { problemSolution } from "@/content/LandingPanel/Home/problemSolution";

const icons = {
  cards: "M2 13h6l2 3h4l2-3h6v8H2zM2 13l3-6h4m11 2 2 4M5 10 16 2l5 7-9 6M10 10l5-4m-3 6 4-3",
  calendar: "M12 20H3V5h17v7M7 3v4m9-4v4M3 10h17M7 14h1m3 0h1M7 17h1M23 18a5 5 0 1 1-10 0 5 5 0 1 1 10 0M16.5 16.5a1.5 1.5 0 1 1 2.5 1.1l-1 .9m0 2v.1",
  keyboard: "M12 6V4h4V2M6 18H2V6h20v12h-4M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m11 0h1M9 22l-3-6 3 1v-4a1.5 1.5 0 0 1 3 0v5m3 4 3-6-3 1v-4a1.5 1.5 0 0 0-3 0",
  camera: "M2 7V2h5m10 0h5v5M2 17v5h5m10 0h5v-5M5 9h4l1-2h4l1 2h4v9H5zM15 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  tag: "M10 20 2 12 12 2h9v8M17 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M12 12h10v7l-3 3h-7zM15 15h4m-4 3h2",
  qr: "M2 2h8v8H2zM14 2h8v8h-8zM2 14h8v8H2zM5 5h2v2H5zM17 5h2v2h-2zM5 17h2v2H5zM14 14h3v3h5v5h-3m-5 0v-4m8-4h-1",
};

function ComparisonCard({ variant }: { variant: "before" | "after" }) {
  const { title, items } = problemSolution[variant];
  const isAfter = variant === "after";
  return (
    <Card
      variant={isAfter ? "outlined" : "dashed"}
      size="md"
      width="full"
      radius="md"
      className="flex flex-col items-start pb-2"
    >
      <h3
        className={
          isAfter
            ? "rounded-[24px] border border-transparent bg-[color-mix(in_srgb,var(--color-sky)_18%,var(--color-white))] px-[14px] py-[6px] text-[length:var(--font-size-title-pill,15px)] text-navy"
            : "rounded-[24px] border border-navy/14 bg-paper px-[14px] py-[6px] text-[length:var(--font-size-title-pill,15px)] text-navy"
        }
      >
        {title}
      </h3>
      <ul className="mt-2 grid flex-1 auto-rows-fr max-[760px]:auto-rows-auto [&_li+li]:border-t [&_li+li]:border-navy/12">
        {items.map(([icon, text]) => (
          <li
            key={icon}
            className="flex items-center gap-[clamp(12px,1.4vw,22px)] py-5 text-[length:var(--font-size-text-list,clamp(14px,1.15vw,16px))] leading-[1.5] font-medium"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="shrink-0 text-navy max-[760px]:w-[32px]"
            >
              <path d={icons[icon]} />
            </svg>
            {text}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function ProblemSolution() {
  return (
    <section
      id="comparison"
      aria-labelledby="comparison-title"
      className="relative overflow-hidden bg-paper pt-[clamp(56px,7vw,112px)] pb-[clamp(56px,8vw,120px)]"
    >
      <Image
        src={ASSETS.images.problemSolutionBanner}
        alt=""
        fill
        aria-hidden
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div className="relative z-10">
        <h2
          id="comparison-title"
          className="mx-auto mt-4 mb-[clamp(32px,4vw,60px)] text-center text-[length:var(--font-size-title-comparison,clamp(24px,3vw,44px))] leading-[1.15] tracking-[-0.035em] text-balance"
        >
          {problemSolution.headline.map(line => (
            <span className="block" key={line}>{line}</span>
          ))}
        </h2>
        <Container className="grid grid-cols-[1fr_clamp(68px,7vw,104px)_1fr] max-[760px]:grid-cols-1 max-[760px]:gap-[14px]">
          <ComparisonCard variant="before" />
          <svg
            className="w-[42px] place-self-center rounded-full border border-sky/50 bg-white/80 p-[9px] text-navy max-[760px]:rotate-90"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            aria-hidden
          >
            <path d="M3 12h18m-8-8 8 8-8 8" />
          </svg>
          <ComparisonCard variant="after" />
        </Container>
      </div>
    </section>
  );
}
