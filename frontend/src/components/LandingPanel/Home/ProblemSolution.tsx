import Image from "next/image";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { problemSolution } from "@/content/LandingPanel/Home/problemSolution";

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
            <Image
              src={ASSETS.icons.comparison[icon]}
              alt=""
              width={40}
              height={40}
              unoptimized
              className="size-10 shrink-0 object-contain max-[760px]:size-8"
            />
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
