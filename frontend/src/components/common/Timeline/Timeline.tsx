// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/* Inline stand-in for @gsap/react's useGSAP. Mirrors its default
   `revertOnUpdate: false`: one gsap.context lives for the component's
   lifetime, the callback is re-added when dependencies change, and the
   context is reverted only on unmount. A callback may return its own
   cleanup, which runs before the next re-add and on unmount. */
function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type TimelineMilestone = {
  id: string;
  heading: string;
  subheading?: string;
  content: string;
  imageUrl?: string;
  imageAlt?: string;
  order: number;
};

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  title?: string;
  subtitle?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  topItems?: readonly TimelineMilestone[];
  bottomItems?: readonly TimelineMilestone[];
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);

  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

export default function Timeline({
  title = "",
  subtitle,
  periodLabel = "",
  textColor = "var(--color-foreground, #041113)",
  mutedTextColor = "var(--color-muted-foreground, #1F3A5F)",
  activeColor = "var(--color-navy, #1F3A5F)",
  backgroundColor = "var(--color-background, #F8F7F4)",
  imageUrl = "",
  imageAlt = "",
  topItems = [],
  bottomItems = [],
  duration,
  scrollDuration = 1.2,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);

  const orderedItems = useMemo(
    () => [...topItems, ...bottomItems].sort((a, b) => a.order - b.order),
    [topItems, bottomItems]
  );

  const isCompactTrack = orderedItems.length <= 4;

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      const slider = wholeSliderRef.current;
      if (!section || !slider) return;

      const isMobile = window.innerWidth < 600;
      const lineWidth = isMobile ? "92%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = isMobile ? "82% 50%" : "92% bottom";
      const lineEnd = isMobile ? "80% 50%" : "92% bottom";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: slideEnd,
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: {
          ease: "none",
        },
      });

      tl.fromTo(
        slider,
        { x: 0 },
        {
          x: () => -Math.max(0, slider.scrollWidth - window.innerWidth),
        }
      );

      if (reducedMotion) {
        gsap.set(".journey-line", { width: lineWidth });
        return;
      }

      gsap.to(".journey-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: lineStart,
          end: lineEnd,
          scrub: true,
        },
      });
    },
    { dependencies: [reducedMotion, isCompactTrack], scope: sectionRef }
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const items = orderedItems;

      if (reducedMotion) {
        items.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
          gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: "transform" });
          if (item.subheading) {
            gsap.set(`.subheading-${item.id}`, {
              opacity: 1,
              clearProps: "transform",
            });
          }
          gsap.set(`.description-${item.id}`, {
            opacity: 1,
            clearProps: "transform",
          });
          if (item.imageUrl) {
            gsap.set(`.image-${item.id}`, {
              opacity: 1,
              scale: 1,
              y: 0,
            });
          }
        });
        return;
      }

      items.forEach((item) => {
        const isTop = topItems.some((topItem) => topItem.id === item.id);
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: "bottom bottom",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.title-${item.id}`, { opacity: 1 });
        if (item.subheading) {
          gsap.set(`.subheading-${item.id}`, { opacity: 0.85 });
        }
        gsap.set(`.description-${item.id}`, { opacity: 1 });
        if (item.imageUrl) {
          gsap.set(`.image-${item.id}`, {
            opacity: 0,
            scale: 0.92,
            y: isTop ? 18 : -18,
          });
        }
      });

      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const subheadingSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      items.forEach((item) => {
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
          type: "chars, words, lines",
          mask: "lines",
        });

        if (item.subheading) {
          subheadingSplits[item.id] = new SplitText(`.subheading-${item.id}`, {
            type: "chars, words, lines",
            mask: "lines",
          });
        }

        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: "chars, words, lines",
          mask: "lines",
        });
      });

      const createItemTimeline = (
        item: TimelineMilestone,
        startPos: number,
        endPos: number
      ) => {
        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const titleLines = titleSplits[item.id]?.lines || [];
        const subheadingLines = subheadingSplits[item.id]?.lines || [];
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const isTop = topItems.some((topItem) => topItem.id === item.id);

        if (!isTop) {
          gsap.set(lineSelector, { transformOrigin: "top top" });
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${startPos}% 30%`,
            end: `${endPos}% 50%`,
            scrub: true,
          },
        });

        timeline
          .to(lineSelector, {
            scaleY: 1,
            duration: normalizedDuration * 0.4,
          })
          .to(
            dotSelector,
            {
              scale: 1,
              duration: normalizedDuration * 0.4,
            },
            "<"
          )
          .fromTo(
            titleLines,
            { yPercent: 115 },
            {
              yPercent: 0,
              delay: -0.8 * normalizedDuration,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            }
          );

        if (subheadingLines.length > 0) {
          timeline.fromTo(
            subheadingLines,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
            "<"
          );
        }

        timeline.fromTo(
          descriptionLines,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: normalizedDuration,
            stagger: 0.02,
            ease: "power2.out",
          },
          "<"
        );

        if (item.imageUrl) {
          timeline.to(
            `.image-${item.id}`,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: normalizedDuration * 0.9,
              ease: "power2.out",
            },
            "<"
          );
        }

        return timeline;
      };

      const isMobile = window.innerWidth < 600;
      const totalCount = Math.max(1, items.length);

      items.forEach((item, index) => {
        const span = isMobile ? 54 : 68;
        const baseStart = isMobile ? 16 : 6;
        const windowSize = isMobile ? 16 : 22;
        const startPos = Math.round(
          baseStart + (index / totalCount) * span
        );
        const endPos = Math.min(90, startPos + windowSize);
        createItemTimeline(item, startPos, endPos);
      });

      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        Object.values(titleSplits).forEach((split) => split?.revert?.());
        Object.values(subheadingSplits).forEach((split) => split?.revert?.());
        Object.values(descriptionSplits).forEach((split) => split?.revert?.());
        window.removeEventListener("resize", handleResize);
      };
    },
    {
      dependencies: [normalizedDuration, reducedMotion, orderedItems, topItems],
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className={
        isCompactTrack
          ? "h-[165vw] max-[600px]:h-[320vh] w-full relative"
          : "h-[200vw] max-[600px]:h-[400vh] w-full relative"
      }
      style={sectionStyle}
    >
      <div className="h-screen w-full sticky top-0 flex items-center pt-[clamp(72px,5.6vw,94px)] max-[760px]:pt-[66px] overflow-hidden">
        <div
          ref={wholeSliderRef}
          className="flex w-max items-stretch gap-[clamp(36px,4vw,64px)] px-[5vw] py-4 max-[600px]:px-[7vw]"
        >
          {/* Left showcase image */}
          <div className="relative w-[clamp(240px,26vw,380px)] shrink-0 self-center aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-md max-[600px]:w-[74vw] max-[600px]:aspect-[4/3]">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              draggable={false}
              sizes="(max-width: 600px) 74vw, 26vw"
              className="object-cover"
            />
          </div>

          {/* Single auto-spaced horizontal storyline track (no overlap at any text size) */}
          <div className="relative flex w-max items-stretch gap-x-[clamp(48px,5.5vw,92px)] pr-[8vw]">
            {/* Center horizontal progress line with endpoint dots */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center h-fit">
              <div
                className="size-3 shrink-0 rounded-full"
                style={activeStyle}
              />
              <div
                className="h-px w-[0%] rounded-full journey-line"
                style={activeStyle}
              />
              <div
                className="size-3 shrink-0 rounded-full"
                style={activeStyle}
              />
            </div>

            {/* Intro column: Title + subtitle above line, period label below line */}
            <div className="grid shrink-0 grid-rows-2 w-[clamp(220px,20vw,320px)] max-[600px]:w-[68vw]">
              <div className="flex flex-col justify-end pb-7">
                <h2 className="font-[family-name:var(--font-heading)] font-bold !text-[clamp(24px,2.6vw,42px)] !leading-[0.98] !tracking-[-0.03em]">
                  {title}
                </h2>
                {subtitle ? (
                  <p
                    className="mt-3 font-[family-name:var(--font-description)] !text-[clamp(13px,1.05vw,16px)] !leading-[1.45]"
                    style={mutedTextStyle}
                  >
                    {subtitle}
                  </p>
                ) : null}
              </div>
              <div className="pt-7">
                <p
                  className="font-[family-name:var(--font-heading)] font-bold !text-[clamp(14px,1.3vw,20px)] !leading-none"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>
            </div>

            {/* Alternating milestones in one normal flex row so spacing automatically adapts */}
            {orderedItems.map((item) => {
              const isTop = topItems.some((topItem) => topItem.id === item.id);
              const contentBlock = (
                <div className="relative pl-6 sm:pl-7">
                  <div className="pointer-events-none absolute left-0 inset-y-0 flex flex-col items-center">
                    {isTop ? (
                      <>
                        <div
                          className={`size-3 shrink-0 -translate-x-1/2 relative left-[0.5px] rounded-full jd-${item.id}`}
                          style={activeStyle}
                        />
                        <div
                          className={`w-px flex-1 origin-bottom rounded-full jl-${item.id}`}
                          style={activeStyle}
                        />
                      </>
                    ) : (
                      <>
                        <div
                          className={`w-px flex-1 origin-top rounded-full jl-${item.id}`}
                          style={activeStyle}
                        />
                        <div
                          className={`size-3 shrink-0 -translate-x-1/2 relative left-[0.5px] rounded-full jd-${item.id}`}
                          style={activeStyle}
                        />
                      </>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h4
                      className={`title-${item.id} font-[family-name:var(--font-heading)] font-bold !text-[clamp(18px,2vw,30px)] !leading-[1.08]`}
                    >
                      {item.heading}
                    </h4>
                    {item.subheading ? (
                      <div
                        className={`subheading-${item.id} opacity-0 text-xs sm:text-sm font-bold tracking-wide`}
                      >
                        {item.subheading}
                      </div>
                    ) : null}
                    <p
                      className={`description-${item.id} font-[family-name:var(--font-description)] !text-[clamp(13px,1.05vw,16px)] !leading-[1.45]`}
                      style={mutedTextStyle}
                    >
                      {item.content}
                    </p>
                  </div>
                </div>
              );

              const imageBlock = item.imageUrl ? (
                <div
                  className={`image-${item.id} opacity-0 relative w-[clamp(200px,20vw,300px)] aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-md max-[600px]:w-[62vw]`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt ?? item.subheading ?? item.heading}
                    fill
                    sizes="(max-width: 600px) 62vw, 20vw"
                    className="object-cover"
                  />
                </div>
              ) : null;

              return (
                <div
                  key={item.id}
                  className="grid shrink-0 grid-rows-2 min-w-[clamp(250px,24vw,380px)] max-w-[clamp(280px,28vw,420px)] max-[600px]:min-w-[68vw] max-[600px]:max-w-[76vw]"
                >
                  {isTop ? (
                    <>
                      <div className="flex items-stretch pb-5">
                        {contentBlock}
                      </div>
                      <div className="flex items-start pt-4">
                        {imageBlock}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-end pb-4">
                        {imageBlock}
                      </div>
                      <div className="flex items-stretch pt-5">
                        {contentBlock}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
