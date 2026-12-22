"use client";

import { useEffect, useId, useRef, useState } from "react";
import Container from "@/components/common/Container/Container";

interface TestimonialsProps {
  id?: string;
  headline: string;
  reviews: readonly {
    topic: string;
    quote: string;
    name: string;
    role: string;
  }[];
}

export default function Testimonials({ id, headline, reviews }: TestimonialsProps) {
  const titleId = useId();
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const playing = visible && !reduced;
  const autoAdvance = reviews.length > 1 && playing && !hovered && !focused;
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    if (stage.current) observer.observe(stage.current);
    return () => {
      media.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(index => (index + 1) % reviews.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoAdvance, active, reviews.length]);

  if (!reviews.length) return null;

  function move(direction: number) {
    setActive(index => (index + direction + reviews.length) % reviews.length);
  }

  return (
    <section
      id={id}
      className="testimonials grid grid-cols-1 content-start bg-white pt-[clamp(72px,8vw,136px)] pb-[clamp(56px,6vw,96px)]"
      data-playing={playing}
      aria-labelledby={titleId}
      aria-roledescription="carousel"
    >
      <Container>
        <h2
          id={titleId}
          className="mb-[clamp(24px,3.5svh,48px)] max-w-[30ch] text-left text-[length:var(--font-size-title-section,clamp(36px,4vw,64px))] text-balance"
        >
          {headline}
        </h2>
      </Container>
      <Container
        ref={stage}
        className="testimonials-stage relative isolate grid touch-pan-y pinch-zoom grid-cols-[8%_1fr] [--edge:color-mix(in_srgb,var(--color-navy)_16%,transparent)] max-[640px]:grid-cols-[26px_1fr]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}

        onTouchStart={({ touches }) => {
          start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <span
          className="flex items-end gap-[clamp(16px,2.2svh,28px)] border-r border-[var(--edge)] py-[clamp(16px,2.5svh,32px)] text-[length:var(--font-size-text-micro,12px)] font-semibold tracking-[0.16em] text-navy uppercase [writing-mode:vertical-rl] max-[640px]:pt-4 max-[640px]:text-[10px]"
          aria-hidden
        />
        <div className="testimonials-slides grid" aria-live={autoAdvance ? "off" : "polite"} aria-atomic="true">
          {reviews.map(({ quote, name, role }, index) => (
            <figure
              key={`${name}-${index}`}
              aria-hidden={active % reviews.length !== index}
              aria-label={`${index + 1} of ${reviews.length}`}
              className="col-start-1 row-start-1 grid grid-rows-[auto_1fr_auto] gap-[clamp(14px,2.2svh,32px)] py-[clamp(16px,2.5svh,32px)] pl-[7%] aria-hidden:invisible max-[640px]:pt-3 max-[640px]:pb-0 max-[640px]:pl-4"
            >
              <span
                className="testimonials-number absolute top-1/2 -left-[5%] -z-[1] -translate-y-1/2 text-[clamp(180px,min(28vw,38svh),420px)] leading-none font-bold tracking-[-0.1em] text-navy/5 max-[640px]:top-[30%] max-[640px]:text-[52vw]"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <blockquote className="max-w-[44ch] text-[length:var(--font-size-text-quote,clamp(20px,min(2.35vw,3.4svh),36px))] leading-[1.24] font-medium tracking-[-0.04em] text-pretty max-[640px]:text-[clamp(20px,5.5vw,24px)]">
                {("“" + quote + "”").split(" ").map((word, i, words) => (
                  <span key={i} style={{ "--order": i / Math.max(1, words.length - 1) } as React.CSSProperties}>
                    {word}{i < words.length - 1 ? " " : ""}
                  </span>
                ))}
              </blockquote>
              <figcaption className="relative grid min-h-[52px] content-center gap-[3px] pr-[125px] pl-[44px] text-navy before:absolute before:top-1/2 before:h-px before:w-5 before:bg-current before:content-[''] max-[640px]:px-0 max-[640px]:text-[14px] max-[640px]:before:hidden">
                <strong>{name}</strong>
                <span className="text-[length:var(--font-size-text-caption,14px)] max-[640px]:text-[12px]">{role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {reviews.length > 1 && (
          <div className="testimonials-controls absolute right-0 bottom-[clamp(16px,2.5svh,32px)] flex gap-3 max-[640px]:static max-[640px]:col-start-2 max-[640px]:mt-[14px] max-[640px]:ml-4 max-[640px]:gap-[6px]">
            {[-1, 1].map(direction => (
              <button
                key={direction}
                type="button"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onClick={() => move(direction)}
                aria-label={direction < 0 ? "Previous testimonial" : "Next testimonial"}
                className="grid size-[52px] cursor-pointer place-items-center rounded-full border border-[var(--edge)] text-navy hover:bg-navy hover:text-white focus-visible:bg-navy focus-visible:text-white active:scale-90 max-[640px]:size-[44px]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d={direction < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
                </svg>
              </button>
            ))}
          </div>
        )}
      </Container>
      <Container
        className="testimonials-marquee mt-[clamp(16px,2.8svh,36px)] flex overflow-hidden text-[clamp(28px,min(4.2vw,5.5svh),58px)] font-bold tracking-[-0.055em] whitespace-nowrap text-navy/10 [mask-image:linear-gradient(90deg,transparent,var(--color-ink)_10%_90%,transparent)]"
        aria-hidden
      >
        {[0, 1].map(copy => (
          <div key={copy} className="flex flex-none">
            {reviews.map((review, index) => (
              <span key={`${review.topic}-${index}`} className="after:mx-[0.55em] after:content-['•']">
                {review.topic}
              </span>
            ))}
          </div>
        ))}
      </Container>
    </section>
  );
}
