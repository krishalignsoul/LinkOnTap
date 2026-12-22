"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Container from "@/components/common/Container/Container";
import { nfcHowItWorks } from "@/content/LandingPanel/NfcCard/howItWorks";

function TimelineStep({ index }: { index: number }) {
  const { title, description, image } = nfcHowItWorks.steps[index];

  return (
    <li className="relative grid items-center gap-5 py-7 pl-14 md:grid-cols-2 md:gap-28 md:py-10 md:pl-0">
      <span
        aria-hidden
        className="absolute top-1/2 left-5 z-10 grid size-10 -translate-1/2 place-items-center rounded-full border border-navy bg-white text-sm font-bold text-navy ring-8 ring-ivory motion-reduce:bg-navy motion-reduce:text-white md:left-1/2 md:size-12"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div
        className={`relative aspect-[1.65] overflow-hidden rounded-[clamp(18px,2vw,32px)] bg-paper shadow-lg shadow-navy/10 motion-safe:opacity-0 ${index % 2 ? "md:order-last" : ""}`}
      >
        <Image src={image} alt="" fill sizes="(max-width: 767px) 85vw, (max-width: 1280px) 40vw, 550px" className="object-cover" />
      </div>
      <div className={`motion-safe:opacity-0 ${index % 2 ? "md:text-right" : ""}`}>
        <h3 className="text-[clamp(24px,2.5vw,38px)] leading-tight tracking-[-0.04em] text-navy">{title}</h3>
        <p className={`mt-3 max-w-[38ch] text-[clamp(16px,1.3vw,20px)] text-ink/80 ${index % 2 ? "md:ml-auto" : ""}`}>{description}</p>
      </div>
    </li>
  );
}

export default function HowItWorks() {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = list.current;
    const line = fill.current;
    if (!timeline || !line) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const desktop = window.matchMedia("(min-width: 48rem)");
      const colours = getComputedStyle(timeline);
      const extend = gsap.to(line, { scaleY: 1, ease: "none", paused: true });
      const steps = Array.from(timeline.querySelectorAll("li"), (row, index) => {
        const [circle, image, text] = row.children;
        const direction = index % 2 ? 1 : -1;
        const reveal = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } })
          .fromTo(image, {
            x: () => desktop.matches ? direction * 40 : 0,
            y: () => desktop.matches ? 0 : 18,
          }, { x: 0, y: 0, opacity: 1 }, 0)
          .fromTo(text, {
            x: () => desktop.matches ? -direction * 30 : 0,
            y: () => desktop.matches ? 0 : 14,
          }, { x: 0, y: 0, opacity: 1 }, 0);
        const activate = gsap.to(circle, {
          backgroundColor: colours.getPropertyValue("--color-navy").trim(),
          color: colours.getPropertyValue("--color-white").trim(),
          duration: 0.3,
          ease: "power2.out",
          paused: true,
        });
        return { row, reveal, activate };
      });

      const advance = () => {
        const bounds = timeline.getBoundingClientRect();
        if (!bounds.height) return;
        const progress = (window.innerHeight * 0.55 - bounds.top) / bounds.height;
        extend.progress(Math.max(extend.progress(), Math.min(progress, 1)));

        // Reveal between 50% and 80% of each measured circle-to-circle segment.
        const filled = extend.progress() * bounds.height;
        let start = 0;
        for (const { row, reveal, activate } of steps) {
          const rect = row.getBoundingClientRect();
          const end = rect.top - bounds.top + rect.height / 2;
          const segment = (filled - start) / (end - start);
          const visible = gsap.utils.clamp(0, 1, (segment - 0.5) / 0.3);
          if (visible > reveal.progress()) reveal.progress(visible);
          if (segment < 1) break;
          if (activate.paused()) activate.play();
          start = end;
        }
      };

      const observer = new ResizeObserver(advance);
      observer.observe(timeline);
      window.addEventListener("scroll", advance, { passive: true });
      window.addEventListener("resize", advance);
      advance();
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", advance);
        window.removeEventListener("resize", advance);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="nfc-how-heading" className="overflow-x-clip bg-ivory py-[clamp(56px,7vw,112px)]">
      <Container size="lg">
        <h2 id="nfc-how-heading" className="mb-10 text-center text-balance">{nfcHowItWorks.heading}</h2>
        <div className="relative">
          <div aria-hidden className="absolute inset-y-0 left-5 w-0.5 -translate-x-1/2 bg-navy/15 md:left-1/2">
            <div ref={fill} className="h-full origin-top bg-navy motion-safe:[transform:scaleY(0)]" />
          </div>
          <ol ref={list} className="relative">
            {nfcHowItWorks.steps.map(({ title }, index) => (
              <TimelineStep key={title} index={index} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
