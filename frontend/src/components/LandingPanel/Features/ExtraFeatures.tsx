"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container/Container";
import { extraFeatures } from "@/content/LandingPanel/Features/extraFeatures";

export default function ExtraFeatures() {
  const [activeTile, setActiveTile] = useState<string | null>(null);

  return (
    <section className="extra-features" aria-labelledby="extra-features-title">
      <Container className="extra-features-grid">
        <motion.h2
          id="extra-features-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {extraFeatures.heading}
        </motion.h2>

        {extraFeatures.tiles.map(({ label, description, src, icon }, index) => {
          const isActive = activeTile === src;

          return (
            <motion.figure
              key={src}
              data-active={isActive}
              tabIndex={0}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.35, ease: "easeOut" } }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() =>
                setActiveTile((prev) => (prev === src ? null : src))
              }
            >
              <Image
                src={src}
                alt={label}
                fill
                sizes="(max-width: 480px) 90vw, (max-width: 820px) 44vw, (max-width: 1400px) 28vw, 392px"
              />
              <figcaption>
                <div className="extra-feature-row">
                  <span className="extra-feature-title">
                    <svg
                      aria-hidden
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={icon} />
                    </svg>
                    <span>{label}</span>
                  </span>

                  <span aria-hidden className="extra-feature-arrow">
                    <ArrowRight className="size-3.5" />
                  </span>
                </div>

                <div className="extra-feature-desc">
                  <span>{description}</span>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </Container>
    </section>
  );
}
