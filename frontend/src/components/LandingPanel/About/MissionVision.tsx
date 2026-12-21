"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Container from "@/components/common/Container/Container";
import { aboutMissionVision } from "@/content/LandingPanel/About/missionVision";

const slides = [
  aboutMissionVision.vision,
  aboutMissionVision.mission,
  aboutMissionVision.originStory,
];

function getSlideState(index: number, active: number) {
  if (index === active) return "active";
  if (index === active - 1) return "past";
  return index < active ? "far-past" : "upcoming";
}

export default function MissionVision() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  // Complete each transition even if scrolling stops midway. Small dead zones
  // around the thresholds keep trackpad jitter from reversing the animation.
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActive((current) => {
      if (progress > 0.69) return 2;
      if (progress < 0.31) return 0;
      if (progress > 0.36 && progress < 0.64) return 1;
      return current;
    });
  });

  return (
    <section
      ref={section}
      aria-label="Our vision, mission, and origin story"
      className="mv-section relative bg-white"
    >
      <div className="mv-stage py-[clamp(24px,4svh,56px)]">
        <Container>
          <div className="mv-panel relative isolate grid gap-6 text-navy">
            {slides.map(({ title, eyebrow, description }, index) => {
              const state = getSlideState(index, active);
              const isActive = state === "active";
              const isPast = state === "past";

              return (
                <div
                  key={title}
                  className="mv-slide relative grid min-h-[clamp(330px,48svh,560px)] grid-cols-[1.2fr_1fr] content-center items-start gap-6 py-12 max-[760px]:grid-cols-1"
                  data-state={state}
                  aria-hidden={!isActive}
                >
                  <h2
                    className={`mv-title flex w-fit flex-wrap items-baseline gap-[0.2em] text-[clamp(40px,6vw,114px)] leading-none tracking-[-0.055em] max-[760px]:text-[clamp(32px,9.3vw,64px)] ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : isPast
                          ? "-translate-y-[calc(100%+48px)] opacity-35"
                          : state === "far-past"
                            ? "-translate-y-[calc(100%+48px)] opacity-0 pointer-events-none"
                            : "translate-y-[calc(100%+48px)] opacity-0 pointer-events-none"
                    }`}
                  >
                    <span className="whitespace-nowrap text-[0.23em] tracking-[0.13em]">
                      {eyebrow}
                    </span>{" "}
                    <span>{title}</span>
                  </h2>
                  <p
                    className={`mv-copy justify-self-end leading-[1.5] text-ink text-pretty max-[760px]:max-w-[42ch] max-[760px]:justify-self-start ${
                      description.length > 220
                        ? "max-w-[44ch] text-[clamp(15px,1.3vw,22px)]"
                        : "max-w-[34ch] text-[clamp(17px,1.55vw,27px)]"
                    } ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : state === "upcoming"
                          ? "pointer-events-none translate-y-5 opacity-0"
                          : "pointer-events-none -translate-y-5 opacity-0"
                    }`}
                  >
                    {description}
                  </p>
                </div>
              );
            })}
            <div className="mv-track hidden" aria-hidden="true">
              <motion.div className="h-full origin-left bg-navy" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
