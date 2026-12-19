"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Container from "@/components/common/Container/Container";
import { aboutMissionVision } from "@/content/LandingPanel/About/missionVision";

const slides = [aboutMissionVision.vision, aboutMissionVision.mission];

export default function MissionVision() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  // Complete the transition even if scrolling stops midway. A small dead
  // zone keeps trackpad jitter from immediately reversing the animation.
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress > 0.54 && active === 0) setActive(1);
    if (progress < 0.46 && active === 1) setActive(0);
  });

  return (
    <section
      ref={section}
      aria-label="Our vision and mission"
      className="mv-section relative bg-white"
    >
      <div className="mv-stage py-[clamp(24px,4svh,56px)]">
        <Container>
          <div className="mv-panel relative isolate grid gap-6 text-navy">
            {slides.map(({ title, eyebrow, description }, index) => (
              <div
                key={title}
                className="mv-slide relative grid min-h-[clamp(330px,48svh,560px)] grid-cols-[1.2fr_1fr] content-center items-start gap-6 py-12 max-[760px]:grid-cols-1"
                data-active={active === index}
              >
                <h2 className="mv-title flex w-fit items-baseline gap-[0.2em] text-[clamp(40px,6vw,114px)] leading-none tracking-[-0.055em] text-inherit max-[760px]:text-[clamp(32px,9.3vw,64px)]">
                  <span className="text-[0.23em] tracking-[0.13em]">{eyebrow}</span> {title}
                </h2>
                <p className="mv-copy max-w-[34ch] justify-self-end text-[clamp(17px,1.55vw,27px)] leading-[1.5] text-ink text-pretty max-[760px]:max-w-[42ch] max-[760px]:justify-self-start">
                  {description}
                </p>
              </div>
            ))}
            <div className="mv-track hidden" aria-hidden="true">
              <motion.div className="h-full origin-left bg-navy" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
