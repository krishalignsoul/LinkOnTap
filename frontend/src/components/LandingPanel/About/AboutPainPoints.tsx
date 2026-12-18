"use client";

import Image from "next/image";
import { useState } from "react";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { aboutPainPoints } from "@/content/LandingPanel/About/about";
import styles from "./AboutPainPoints.module.css";

export default function AboutPainPoints() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { eyebrow, items, subtitle } = aboutPainPoints;

  return (
    <section aria-labelledby="about-pain-points-heading" className={styles.hero}>
      <Container>
        <div className={styles.panel}>
          <div className={styles.intro}>
            <div>
              <h1 id="about-pain-points-heading" className={styles.heading}>
                {eyebrow}{" "}
                {/* Stack the endings so changing the selection never moves the controls. */}
                <span className={styles.endings} aria-live="polite">
                  {items.map((item, index) => (
                    <span key={item.title} aria-hidden={index !== activeIndex}>
                      {item.phrase}
                    </span>
                  ))}
                </span>
              </h1>
              <p className={styles.subtitle}>{subtitle}</p>
            </div>
            <div className={styles.photo}>
              <Image
                src={ASSETS.images.featuresMeeting}
                alt="Colleagues working together around a table"
                fill
                preload
                sizes="(max-width: 760px) 92vw, (max-width: 1600px) 28vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
          <div className={styles.points}>
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={index === activeIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
