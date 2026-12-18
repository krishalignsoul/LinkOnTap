"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/common/Container/Container";
import { testimonials } from "@/content/LandingPanel/Home/testimonials";

const { headline, reviews } = testimonials;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const playing = visible && !reduced;
  const autoAdvance = playing && !hovered && !focused;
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
  }, [autoAdvance, active]);

  function move(direction: number) {
    setActive(index => (index + direction + reviews.length) % reviews.length);
  }

  return (
    <section id="use-cases" className="testimonials" data-playing={playing} aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <Container>
        <h2 id="testimonials-title">{headline}</h2>
      </Container>
      <Container
        ref={stage}
        className="testimonials-stage"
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
        <span className="testimonials-label" aria-hidden>
          {/* Testimonials */}
          {/* <span className="testimonials-track">
            <span style={{ "--progress": (active + 1) / reviews.length } as React.CSSProperties} />
          </span> */}
        </span>
        <div className="testimonials-slides" aria-live={autoAdvance ? "off" : "polite"} aria-atomic="true">
          {reviews.map(({ topic, quote, name, role }, index) => (
            <figure key={name} aria-hidden={active !== index} aria-label={`${index + 1} of ${reviews.length}`}>
              <span className="testimonials-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              {/* <span className="testimonials-topic">{topic}</span> */}
              <blockquote>
                {("“" + quote + "”").split(" ").map((word, i, words) => (
                  <span key={i} style={{ "--order": i / (words.length - 1) } as React.CSSProperties}>
                    {word}{i < words.length - 1 ? " " : ""}
                  </span>
                ))}
              </blockquote>
              <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="testimonials-controls">
          {[-1, 1].map(direction => (
            <button key={direction} type="button" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onClick={() => move(direction)}
              aria-label={direction < 0 ? "Previous testimonial" : "Next testimonial"}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d={direction < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
              </svg>
            </button>
          ))}
        </div>
      </Container>
      <Container className="testimonials-marquee" aria-hidden>
        {[0, 1].map(copy => (
          <div key={copy}>
            {reviews.map(review => <span key={review.topic}>{review.topic}</span>)}
          </div>
        ))}
      </Container>
    </section>
  );
}
