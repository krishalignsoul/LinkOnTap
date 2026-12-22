"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { hero } from "@/content/LandingPanel/Home/hero";
import DownloadButton from "../layout/DownloadButton";

const transition = 0.48;
const fade = 0.3;
const stagger = 0.02;

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const content = copy.current;
    if (!video || !content) return;

    const steps = hero.steps.map(({ start }, index) => ({
      start,
      parts: content.querySelectorAll<HTMLElement>(`[data-step="${index}"]`),
    }));
    let frame = 0;
    let firstPlay = true;
    let lastActive = -1;
    let transitioning = false;

    const sync = () => {
      cancelAnimationFrame(frame);
      const { currentTime, duration } = video;
      if (!duration) return;
      const active = steps.findLastIndex(step => step.start <= currentTime);
      const start = steps[active].start;
      const end = steps[active + 1]?.start ?? duration;
      progress.current?.style.setProperty("--progress", String(active + (currentTime - start) / (end - start)));

      if (currentTime >= transition / 2) firstPlay = false;
      const changing = currentTime - start < transition / 2 || end - currentTime < transition / 2;
      if (changing || transitioning || active !== lastActive) {
        steps.forEach(({ start, parts }, index) => {
          const end = steps[index + 1]?.start ?? duration;
          // Use the same fade on either side of the loop boundary.
          let time = currentTime;
          if (index === 0 && time > duration - transition / 2) time -= duration;
          if (index === steps.length - 1 && !firstPlay && time < transition / 2) time += duration;
          if (index === 0 && firstPlay) time = transition / 2;

          parts.forEach((part, line) => {
            const elapsed = time - line * stagger;
            const entering = elapsed < start + fade;
            const remaining = entering ? elapsed - start : end - elapsed;
            const offset = entering ? fade + stagger * (parts.length - 1) - transition / 2 : transition / 2;
            const fraction = Math.min(1, Math.max(0, (remaining + offset) / fade));
            const opacity = fraction * fraction * (3 - 2 * fraction);
            part.style.opacity = String(opacity);
            part.style.transform = `translateY(${(entering ? 1 : -1) * (1 - opacity) * 8}px)`;
            if (active !== lastActive) part.setAttribute("aria-hidden", String(index !== active));
          });
        });
        transitioning = changing;
        lastActive = active;
      }
      if (!video.paused) frame = requestAnimationFrame(sync);
    };

    const events = ["loadedmetadata", "play", "pause", "seeked", "timeupdate"];
    events.forEach(event => video.addEventListener(event, sync));
    sync();
    return () => {
      cancelAnimationFrame(frame);
      events.forEach(event => video.removeEventListener(event, sync));
    };
  }, []);

  return (
    <section className="hero sticky top-[clamp(72px,5.6vw,94px)] flex min-h-[var(--hero-height)] items-center max-[760px]:top-[66px]">
      <Container>
        <div ref={copy} className="copy relative z-[1] w-[min(75%,920px)] pt-[40px] pb-[88px] max-[960px]:w-[56%] max-[960px]:portrait:w-full max-[960px]:portrait:pt-[clamp(14px,3.2dvh,40px)] max-[960px]:portrait:pb-[18px] max-[559px]:w-full max-[559px]:pt-[clamp(14px,3.2dvh,40px)] max-[559px]:pb-[18px]">
          {/* Reserve the original copy height so the controls and mobile video stay fixed. */}
          <h1 className="grid text-[length:var(--font-size-title-hero-fallback,min(4.05vw,82px))] leading-[1.09] tracking-[-0.05em] text-navy min-[961px]:text-[length:var(--font-size-title-hero,min(3.7vw,8dvh,74px))] max-[960px]:text-[4.35vw] max-[960px]:portrait:text-[length:var(--font-size-title-hero-mobile,clamp(25px,8.2vw,46px))] max-[960px]:portrait:leading-[1.05] max-[960px]:portrait:tracking-[-0.045em] max-[559px]:text-[length:var(--font-size-title-hero-mobile,clamp(25px,8.2vw,46px))] max-[559px]:leading-[1.05] max-[559px]:tracking-[-0.045em]">
            <span aria-hidden className="invisible col-start-1 row-start-1">
              {hero.headline.map(line => <span key={line} className="block">{line} </span>)}
            </span>
            {hero.steps.map(({ start, headline }, index) => (
              <span key={start} className="col-start-1 row-start-1">
                {headline.map(line => (
                  <span key={line} data-step={index} aria-hidden={index !== 0} className="block" style={{ opacity: index === 0 ? 1 : 0 }}>{line} </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="grid my-[1.6em] mb-[2em] max-w-[min(39vw,650px)] min-[961px]:text-[length:var(--font-size-desc-hero,clamp(17px,min(1.35vw,3dvh),24px))] max-[960px]:max-w-[46vw] max-[960px]:portrait:my-[clamp(10px,2dvh,22px)] max-[960px]:portrait:mb-[clamp(14px,2.4dvh,26px)] max-[960px]:portrait:max-w-[min(84vw,460px)] max-[960px]:portrait:text-[length:var(--font-size-desc-hero-mobile,clamp(12.5px,3.45vw,17px))] max-[960px]:portrait:leading-[1.4] max-[559px]:my-[clamp(10px,2dvh,22px)] max-[559px]:mb-[clamp(14px,2.4dvh,26px)] max-[559px]:max-w-[min(84vw,460px)] max-[559px]:text-[length:var(--font-size-desc-hero-mobile,clamp(12.5px,3.45vw,17px))] max-[559px]:leading-[1.4]">
            <span aria-hidden className="invisible col-start-1 row-start-1">{hero.description}</span>
            {hero.steps.map(({ start, description }, index) => (
              <span key={start} data-step={index} aria-hidden={index !== 0} className="col-start-1 row-start-1" style={{ opacity: index === 0 ? 1 : 0 }}>
                {description}
              </span>
            ))}
          </p>
          <div className="actions relative flex w-fit flex-wrap items-center gap-[12px] max-[960px]:portrait:gap-[10px] max-[559px]:gap-[10px]">
            <DownloadButton label={hero.primary} variant="primary" />
            <div ref={progress} aria-hidden className="hero-progress absolute top-full left-0 mt-[clamp(14px,3dvh,28px)] flex h-[4px] w-full gap-[4px] max-[960px]:mt-[14px] max-[512px]:max-w-[220px]">
              {hero.steps.map(({ start }, index) => (
                <span key={start} className="flex-1 overflow-hidden rounded-full bg-white ring-1 ring-navy/5">
                  <span
                    className="block h-full origin-left bg-navy"
                    style={{ transform: `scaleX(clamp(0, var(--progress, 0) - ${index}, 1))` }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
      <video
        ref={videoRef}
        src={ASSETS.videos.hero}
        poster={ASSETS.icons.heroScannerPoster}
        aria-label="A phone scans a LinkOnTap card, fills in contact details and detects an NFC tap"
        width={615}
        height={800}
        autoPlay
        muted
        loop
        playsInline
        className="art pointer-events-none absolute -right-[2px] -bottom-[1px] h-auto w-[min(48%,calc((var(--hero-height)-clamp(24px,4vw,64px))*615/800))] max-[960px]:portrait:w-[min(74%,35dvh)] max-[559px]:w-[min(74%,35dvh)]"
      />
    </section>
  );
}
