"use client";

import Image from "next/image";
import { useState } from "react";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { aboutPainPoints } from "@/content/LandingPanel/About/painPoints";

export default function AboutPainPoints() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { eyebrow, items } = aboutPainPoints;

  return (
    <section
      aria-labelledby="about-pain-points-heading"
      className="flex min-h-[calc(100svh-clamp(72px,5.6vw,94px))] flex-col justify-center bg-paper py-[clamp(28px,4svh,56px)] text-navy"
    >
      <Container>
        <div className="grid grid-cols-[2fr_1fr] items-center gap-[5%] max-[760px]:grid-cols-1 max-[760px]:gap-6">
          <div>
            <h1
              id="about-pain-points-heading"
              className="text-[clamp(24px,2.55vw,40px)] tracking-[-0.035em] text-inherit text-balance"
            >
              {eyebrow}{" "}
              {/* Stack the endings so changing the selection never moves the controls. */}
              <span
                className="mt-[0.25em] grid text-[clamp(44px,6.25vw,98px)] leading-[0.98] tracking-[-0.055em] text-navy max-[760px]:text-[clamp(32px,9.6vw,68px)]"
                aria-live="polite"
              >
                {items.map((item, index) => (
                  <span
                    key={item.title}
                    aria-hidden={index !== activeIndex}
                    className="col-start-1 row-start-1 aria-hidden:invisible aria-hidden:opacity-0 motion-safe:transition-[opacity,border-color] motion-safe:duration-200 motion-safe:ease-in-out"
                  >
                    {item.phrase}
                  </span>
                ))}
              </span>
            </h1>
            <div className="mt-6 grid max-w-[51ch]" aria-live="polite">
              {items.map((item, index) => (
                <p
                  key={item.title}
                  aria-hidden={index !== activeIndex}
                  className="col-start-1 row-start-1 text-[clamp(17px,1.45vw,22px)] text-navy aria-hidden:invisible aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-in-out"
                >
                  {item.subtitle}
                </p>
              ))}
            </div>
          </div>
          <div className="relative self-stretch overflow-hidden rounded-[18px] max-[760px]:h-[clamp(155px,45vw,260px)]">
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
        <div className="mt-[clamp(32px,5svh,72px)] grid grid-cols-4 gap-[clamp(22px,3vw,48px)] max-[1023px]:grid-cols-2 max-[760px]:mt-8 max-[540px]:grid-cols-1">
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={index === activeIndex}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className="flex flex-col gap-[10px] border-t border-white/25 pt-5 text-left font-[family-name:var(--font-description)] text-[clamp(15px,1.12vw,18px)] leading-[1.5] font-normal text-navy opacity-70 focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-sky aria-pressed:border-navy aria-pressed:opacity-100 motion-safe:transition-[opacity,border-color] motion-safe:duration-200 motion-safe:ease-in-out max-[540px]:gap-[6px] max-[540px]:pt-[14px]"
            >
              <strong className="font-[family-name:var(--font-heading)] text-[clamp(19px,1.6vw,24px)] leading-[1.2] font-bold tracking-[-0.025em]">
                {item.title}
              </strong>
              <span>{item.description}</span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
