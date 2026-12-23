"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/Button/Button";
import Container from "@/components/Container/Container";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { hero } from "@/content/LandingPanel/Home/hero";
import DownloadButton from "@/app/LandingPanel/layout/DownloadButton";

const transition = 0.48;
const stagger = 0.02;

export default function HeroSection() {
  const [step, setStep] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progress.current;
    const actions = bar?.parentElement;
    const section = bar?.closest("section");
    const content = copy.current;
    const video = videoRef.current;
    if (!bar || !actions || !section || !content || !video) return;

    const positionBar = () => {
      const boundary = getComputedStyle(video).position === "static" ? video.getBoundingClientRect().top : section.getBoundingClientRect().bottom;
      const gap = boundary - actions.getBoundingClientRect().bottom;
      actions.style.setProperty("--progress-offset", `${Math.max(bar.offsetHeight / 2 + 8, gap / 2)}px`);
    };

    const observer = new ResizeObserver(positionBar);
    [section, content, actions, video].forEach(element => observer.observe(element));
    positionBar();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const content = copy.current;
    if (!video || !content) return;

    const { steps } = hero;
    const parts = content.querySelectorAll<HTMLElement>("[data-hero-part]");
    const fade = transition / 2 - stagger * (parts.length - 1);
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
        if (active !== lastActive) setStep(active);
        const entering = !firstPlay && currentTime - start < transition / 2;
        parts.forEach((part, line) => {
          const remaining = entering
            ? currentTime - start - line * stagger
            : end - currentTime - (parts.length - 1 - line) * stagger;
          const fraction = Math.min(1, Math.max(0, remaining / fade));
          const opacity = fraction * fraction * (3 - 2 * fraction);
          part.style.opacity = String(opacity);
          part.style.transform = `translateY(${(entering ? 1 : -1) * (1 - opacity) * 8}px)`;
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
        <div ref={copy} className="copy relative z-[1] w-[min(75%,920px)] pt-[40px] pb-[88px] [@media(min-width:560px)_and_(max-height:640px)_and_(orientation:landscape)]:pb-[48px]! max-[960px]:w-[56%] max-[960px]:portrait:w-full max-[960px]:portrait:pt-[clamp(14px,3.2dvh,40px)] max-[960px]:portrait:pb-[56px] max-[559px]:w-full max-[559px]:pt-[clamp(14px,3.2dvh,40px)] max-[559px]:pb-[56px]">
          <span className="mb-[clamp(8px,1.8dvh,18px)] flex items-center text-sky/50 gap-[0.25em] text-[clamp(26px,3vw,42px)] leading-none font-semibold tracking-tight tabular-nums">
            <span aria-hidden>{String(step + 1).padStart(2, "0")}.</span>
            <span className="text font-semibold whitespace-nowrap text-sky/50">{hero.steps[step].title}</span>
          </span>
          {/* Reserve the original copy height so the controls and mobile video stay fixed. */}
          <h1 className="grid text-[length:var(--font-size-title-hero-fallback,min(4.05vw,82px))] leading-[1.09] tracking-[-0.05em] text-navy min-[961px]:text-[length:var(--font-size-title-hero,min(3.7vw,8dvh,74px))] max-[960px]:text-[4.35vw] max-[960px]:portrait:text-[length:var(--font-size-title-hero-mobile,clamp(25px,8.2vw,46px))] max-[960px]:portrait:leading-[1.05] max-[960px]:portrait:tracking-[-0.045em] max-[559px]:text-[length:var(--font-size-title-hero-mobile,clamp(25px,8.2vw,46px))] max-[559px]:leading-[1.05] max-[559px]:tracking-[-0.045em]">
            <span aria-hidden className="invisible col-start-1 row-start-1">
              {hero.headline.map(line => <span key={line} className="block">{line} </span>)}
            </span>
            <span className="col-start-1 row-start-1">
              {hero.steps[step].headline.map((line, index) => (
                <span key={index} data-hero-part className="block">{line} </span>
              ))}
            </span>
          </h1>
          <div className="@container max-w-[min(39vw,650px)] max-[960px]:max-w-[46vw] max-[960px]:portrait:max-w-[min(84vw,460px)] max-[559px]:max-w-[min(84vw,460px)] [@media(min-width:560px)_and_(max-height:640px)_and_(orientation:landscape)]:max-w-full">
            <p className="grid my-[1.6em] mb-[2em] min-[961px]:text-[length:var(--font-size-desc-hero,clamp(17px,min(1.35vw,3dvh),24px))] max-[960px]:portrait:my-[clamp(10px,2dvh,22px)] max-[960px]:portrait:mb-[clamp(14px,2.4dvh,26px)] max-[960px]:portrait:text-[length:var(--font-size-desc-hero-mobile,clamp(12.5px,3.45vw,17px))] max-[960px]:portrait:leading-[1.4] max-[559px]:my-[clamp(10px,2dvh,22px)] max-[559px]:mb-[clamp(14px,2.4dvh,26px)] max-[559px]:text-[length:var(--font-size-desc-hero-mobile,clamp(12.5px,3.45vw,17px))] max-[559px]:leading-[1.4]">
              <span aria-hidden className="invisible col-start-1 row-start-1">{hero.description}</span>
              <span data-hero-part className="col-start-1 row-start-1">
                {hero.steps[step].description}
              </span>
            </p>
            <div className="actions relative grid max-w-[452px] grid-cols-2 items-center gap-[12px] max-[960px]:portrait:gap-[10px] max-[559px]:gap-[10px]">
              <ButtonLink href={`${ROUTES.nfcCard}#materials`} variant="primary" fullWidth className="px-2 @max-[340px]:text-xs">
                {hero.primary}
              </ButtonLink>
              <DownloadButton label={hero.secondary} variant="secondary" className="w-full px-2 @max-[340px]:text-xs" />
              <div ref={progress} aria-hidden className="hero-progress absolute top-[calc(100%+var(--progress-offset,42px))] left-0 mt-0! flex w-[96%] -translate-y-1/2 items-center gap-[8%] text-navy">
                <div className="flex h-[6px] flex-1 gap-[6px]">
                  {hero.steps.map(({ start }, index) => (
                    <span key={start} className="flex-1 overflow-hidden rounded-full bg-navy/15">
                      <span
                        className="block h-full origin-left bg-navy"
                        style={{ transform: `scaleX(clamp(0, var(--progress, 0) - ${index}, 1))` }}
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="hero-background" colorInterpolationFilters="sRGB">
          {/* Fade the near-white backdrop to transparent while keeping the cream card. */}
          <feColorMatrix values="1 0 0 0 0
                                 0 1 0 0 0
                                 0 0 1 0 0
                                 0 -51 0 49 0" />
        </filter>
      </svg>
      <video
        ref={videoRef}
        style={{ filter: "url(#hero-background)" }}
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
