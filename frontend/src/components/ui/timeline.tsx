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

const defaultTopJourneyData: readonly TimelineMilestone[] = [
  {
    id: "2020-march",
    heading: "2020 March",
    content: "Signal research turns scattered notes into a clear product thesis",
    order: 1,
  },
  {
    id: "2021-july",
    heading: "2021 July",
    content: "Founding release ships with the first live customer journeys",
    order: 3,
  },
  {
    id: "2023-april",
    heading: "2023 April",
    content: "Automation layer connects insight, publishing, and sales motion",
    order: 5,
  },
  {
    id: "2026-may",
    heading: "2026 May",
    content: "New markets open with localized launches and faster onboarding",
    order: 7,
  },
];

const defaultBottomJourneyData: readonly TimelineMilestone[] = [
  {
    id: "2020-november",
    heading: "2020 November",
    content: "Prototype sprint validates the experience with real operators",
    order: 2,
  },
  {
    id: "2022-october",
    heading: "2022 October",
    content: "Community feedback reshapes the roadmap into sharper releases",
    order: 4,
  },
  {
    id: "2025-september",
    heading: "2025 September",
    content: "Companion mobile workflows make the timeline travel-ready",
    order: 6,
  },
];

export default function Timeline({
  title = "Product Storyline",
  subtitle,
  periodLabel = "2020 — 2026",
  textColor = "var(--color-foreground, #041113)",
  mutedTextColor = "var(--color-muted-foreground, #1F3A5F)",
  activeColor = "var(--color-navy, #1F3A5F)",
  backgroundColor = "var(--color-background, #F8F7F4)",
  imageUrl = "/LandingPanel/images/features-meeting.jpg",
  imageAlt = "Workspace preview",
  topItems = defaultTopJourneyData,
  bottomItems = defaultBottomJourneyData,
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
      if (!section) return;

      const isMobile = window.innerWidth < 600;
      const slidePercent = isCompactTrack
        ? isMobile
          ? -62
          : -46
        : isMobile
          ? -57
          : -65;
      const lineWidth = isMobile ? "72%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = isMobile ? "82% 50%" : "92% bottom";
      const lineEnd = isMobile ? "80% 50%" : "92% bottom";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: slideEnd,
          scrub: true,
        },
        defaults: {
          ease: "none",
        },
      });

      tl.fromTo(
        wholeSliderRef.current,
        { xPercent: 0 },
        { xPercent: slidePercent }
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
        });
        return;
      }

      items.forEach((item) => {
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
      <div className="h-screen w-full sticky top-0 pt-[calc(var(--bar,76px)+5vh)] overflow-hidden">
        <div
          ref={wholeSliderRef}
          className={
            isCompactTrack
              ? "mr-[2vw] flex h-[32vw] min-h-[380px] w-[175vw] items-center gap-[4vw] px-[5vw] max-[600px]:h-[74vh] max-[600px]:w-[420vw] max-[600px]:px-[7vw]"
              : "mr-[2vw] flex h-[30vw] min-h-[380px] w-[240vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[800vw] max-[600px]:px-[7vw]"
          }
        >
          {/* Left showcase image */}
          <div className="relative h-full w-[28vw] shrink-0 overflow-hidden rounded-[1.25vw] max-[600px]:h-[62vw] max-[600px]:w-[82vw] max-[600px]:rounded-[5vw] border border-[var(--color-border)] shadow-[var(--shadow-md)]">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              draggable={false}
              sizes="(max-width: 600px) 82vw, 28vw"
              className="object-cover"
            />
          </div>

          <div className="relative h-full w-full">
            {/* Horizontal progress line with endpoint dots */}
            <div className="w-full absolute left-0 top-[49%] -translate-y-1/2 flex items-center h-fit">
              <div
                className="h-[.8vw] max-[600px]:h-[2vw] max-[600px]:w-[2vw] w-[.8vw] shrink-0 rounded-full"
                style={activeStyle}
              />
              <div
                className="h-px w-[0%] rounded-full journey-line"
                style={activeStyle}
              />
              <div
                className="h-[.8vw] max-[600px]:h-[2vw] max-[600px]:w-[2vw] w-[.8vw] shrink-0 rounded-full"
                style={activeStyle}
              />
            </div>

            {/* Top half: Title + top milestones */}
            <div className="flex h-1/2 w-full items-center justify-start gap-[2vw]">
              <div className="h-full w-[22%] shrink-0 pt-[1vw] max-[600px]:h-fit max-[600px]:pt-[4vw]">
                <h2 className="font-[family-name:var(--font-heading)] font-bold !text-[clamp(24px,2.8vw,44px)] !leading-[0.98] !tracking-[-0.03em]">
                  {title}
                </h2>
                {subtitle ? (
                  <p
                    className="mt-3 font-[family-name:var(--font-description)] !text-[clamp(13px,1.05vw,16px)] !leading-[1.45] max-w-[30ch]"
                    style={mutedTextStyle}
                  >
                    {subtitle}
                  </p>
                ) : null}
              </div>

              <div className="w-full flex h-full gap-x-[16vw] max-[600px]:gap-x-[32vw]">
                {topItems.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[30vw] px-[2.5vw] max-[600px]:flex max-[600px]:w-[72vw] max-[600px]:flex-col max-[600px]:px-[6vw]"
                  >
                    <div className="w-full absolute left-0 bottom-0 top-0 h-full">
                      <div
                        className={`size-[1vw] max-[600px]:size-[2.5vw] -translate-x-1/2 relative aspect-square rounded-full jd-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`h-[94%] w-px origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="mt-[-0.5vw] space-y-[0.65vw] max-[600px]:mt-[-2vw]">
                      <h4
                        className={`title-${item.id} font-[family-name:var(--font-heading)] font-bold !text-[clamp(18px,2vw,30px)] !leading-[1.08]`}
                      >
                        {item.heading}
                      </h4>
                      {item.subheading ? (
                        <div className={`subheading-${item.id} opacity-0 text-xs sm:text-sm font-bold tracking-wide`}>
                          {item.subheading}
                        </div>
                      ) : null}
                      <p
                        className={`description-${item.id} w-[92%] font-[family-name:var(--font-description)] !text-[clamp(13px,1.15vw,17px)] !leading-[1.4] max-[600px]:w-[92%] max-[600px]:!text-[15px]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom half: Period label + bottom milestones */}
            <div className="h-1/2 flex items-center justify-start w-full">
              <div className="w-[22%] pt-[2vw] max-[600px]:pt-[5vw] h-full shrink-0">
                <p
                  className="font-[family-name:var(--font-heading)] font-bold !text-[clamp(14px,1.4vw,22px)] !leading-none max-[600px]:!text-[16px]"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="w-full flex h-full gap-x-[16vw] ml-[15vw] max-[600px]:gap-x-[32vw] max-[600px]:ml-[24vw]">
                {bottomItems.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[30vw] px-[2.5vw] max-[600px]:w-[72vw] max-[600px]:px-[6vw]"
                  >
                    <div className="w-full absolute left-0 bottom-[-1%] h-full">
                      <div
                        className={`h-[94%] origin-top w-px rounded-full max-[600px]:h-full jl-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`size-[1vw] max-[600px]:size-[2.5vw] -translate-x-1/2 relative w-auto aspect-square rounded-full jd-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="flex h-full w-full flex-col justify-end pb-[0.5vw] space-y-[0.65vw]">
                      <h4
                        className={`title-${item.id} font-[family-name:var(--font-heading)] font-bold !text-[clamp(18px,2vw,30px)] !leading-[1.08]`}
                      >
                        {item.heading}
                      </h4>
                      {item.subheading ? (
                        <div className={`subheading-${item.id} opacity-0 text-xs sm:text-sm font-bold tracking-wide`}>
                          {item.subheading}
                        </div>
                      ) : null}
                      <p
                        className={`description-${item.id} w-[92%] font-[family-name:var(--font-description)] !text-[clamp(13px,1.15vw,17px)] !leading-[1.4] max-[600px]:w-[92%] max-[600px]:!text-[15px]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
