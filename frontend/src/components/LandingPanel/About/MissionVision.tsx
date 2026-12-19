"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { aboutMissionVision } from "@/content/LandingPanel/About/about";

const slides = [
  { ...aboutMissionVision.vision, image: ASSETS.images.aboutVision },
  { ...aboutMissionVision.mission, image: ASSETS.images.aboutMission },
];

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
      className="mv-section relative bg-paper"
    >
      <div className="mv-stage py-[clamp(24px,4svh,56px)]">
        <Container>
          <div className="mv-panel relative isolate grid gap-6 text-white [--gutter:clamp(24px,5vw,96px)] [--radius:28px]">
            {slides.map(({ title, eyebrow, description, image }, index) => (
              <div
                key={title}
                className="mv-slide relative grid min-h-[clamp(330px,48svh,560px)] grid-cols-[1.2fr_1fr] content-center items-start gap-6 px-[var(--gutter)] py-12 max-[760px]:grid-cols-1"
                data-active={active === index}
              >
                <div className="mv-backdrop absolute inset-0 -z-[1] overflow-hidden rounded-[var(--radius)] bg-navy after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(90deg,rgb(4_17_19/48%),transparent_44%,rgb(4_17_19/65%)),linear-gradient(0deg,rgb(31_58_95/25%),rgb(4_17_19/55%)_50%,rgb(31_58_95/24%))]">
                  <Image src={image} alt="" fill sizes="92vw" className="object-cover" />
                </div>
                <h2 className="mv-title flex w-fit items-baseline gap-[0.2em] text-[clamp(40px,6vw,114px)] leading-none tracking-[-0.055em] text-inherit max-[760px]:text-[clamp(32px,9.3vw,64px)]">
                  <span className="text-[0.23em] tracking-[0.13em]">{eyebrow}</span> {title}
                </h2>
                <p className="mv-copy max-w-[34ch] justify-self-end text-[clamp(17px,1.55vw,27px)] leading-[1.5] text-pretty max-[760px]:max-w-[42ch] max-[760px]:justify-self-start">
                  {description}
                </p>
              </div>
            ))}
            <div className="mv-track hidden" aria-hidden="true">
              <motion.div className="h-full origin-left bg-white" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
