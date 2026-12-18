"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { aboutMissionVision } from "@/content/LandingPanel/About/about";
import styles from "./MissionVision.module.css";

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
    <section ref={section} aria-label="Our vision and mission" className={styles.section}>
      <div className={styles.stage}>
        <Container>
          <div className={styles.panel}>
            {slides.map(({ title, eyebrow, description, image }, index) => (
              <div key={title} className={styles.slide} data-active={active === index}>
                <div className={styles.backdrop}>
                  <Image src={image} alt="" fill sizes="92vw" className="object-cover" />
                </div>
                <h2 className={styles.title}>
                  <span>{eyebrow}</span> {title}
                </h2>
                <p className={styles.copy}>{description}</p>
              </div>
            ))}
            <div className={styles.track} aria-hidden="true">
              <motion.div style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
