// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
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

type AlternatingStep = {
  title: string;
  description: string;
  image: string;
};

type AlternatingTimelineProps = {
  orientation: "vertical";
  variant: "alternating";
  items: readonly AlternatingStep[];
};

type VerticalTimelineProps = {
  variant?: "sticky";
  orientation: "vertical";
  items: readonly {
    id: string;
    label: string;
    content: ReactNode;
  }[];
};

type HorizontalTimelineProps = {
  orientation?: "horizontal";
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

export type TimelineProps = HorizontalTimelineProps | VerticalTimelineProps | AlternatingTimelineProps;

export default function Timeline(props: TimelineProps) {
  if (props.orientation === "vertical") {
    if (props.variant === "alternating") {
      return <AlternatingTimeline {...props} />;
    }

    return props.items.map(({ id, label, content }, index) => (
      <article
        key={id}
        id={id}
        className="group relative m-auto grid w-[min(100%,960px)] scroll-mt-8 grid-cols-[var(--axis)_minmax(0,1fr)] gap-x-[min(6vw,60px)] [--axis:min(15vw,164px)] before:absolute before:top-4 before:left-[var(--axis)] before:h-full before:w-px before:bg-[var(--rule)] before:content-[''] last:before:h-[calc(100%-16px)] max-[940px]:block max-[940px]:pl-[32px] max-[940px]:[--axis:6px] max-[940px]:[--indent:32px] max-[940px]:before:top-6 max-[940px]:last:before:h-[calc(100%-24px)] max-[700px]:pl-[24px] max-[700px]:[--indent:24px]"
        aria-labelledby={`${id}-title`}
      >
        <div
          className="sticky top-[calc(clamp(72px,5.6vw,94px)+32px)] mb-3 self-start pr-[22px] text-right text-[14px] font-medium text-[var(--muted)] after:absolute after:top-4 after:left-full after:size-3 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-navy after:shadow-[0_0_0_4px_var(--color-paper)] after:content-[''] max-[940px]:top-[clamp(72px,5.6vw,94px)] max-[940px]:z-[1] max-[940px]:flex max-[940px]:items-center max-[940px]:gap-[10px] max-[940px]:bg-white max-[940px]:py-2 max-[940px]:pr-0 max-[940px]:after:top-1/2 max-[940px]:after:left-[calc(var(--axis)-var(--indent))] max-[760px]:top-[66px]"
          aria-hidden
        >
          <span className="mt-[2px] mr-0 mb-[10px] ml-auto block w-fit rounded-[6px] bg-navy px-3 py-1 font-bold text-white max-[940px]:my-[2px]">
            {String(index + 1).padStart(2, "0")}
          </span>
          {label}
        </div>
        <div className="group-not-last:pb-[clamp(52px,6vw,92px)]">
          {content}
        </div>
      </article>
    ));
  }

  return <HorizontalTimeline {...props} />;
}

function HorizontalTimeline({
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
}: HorizontalTimelineProps) {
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

function TimelineStep({ title, description, image, index }: AlternatingStep & { index: number }) {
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

function AlternatingTimeline({ items }: AlternatingTimelineProps) {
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
        return { row, reveal, activate, enteredFromAbove: false };
      });

      const advance = () => {
        const bounds = timeline.getBoundingClientRect();
        if (!bounds.height) return;
        const progress = (window.innerHeight * 0.55 - bounds.top) / bounds.height;
        extend.progress(gsap.utils.clamp(0, 1, progress));

        const filled = progress * bounds.height;
        let start = 0;
        for (const step of steps) {
          const { row, reveal, activate } = step;
          const rect = row.getBoundingClientRect();
          const end = rect.top - bounds.top + rect.height / 2;
          if (filled >= end) {
            activate.play();
          } else {
            activate.reverse();
          }

          // Only reset offscreen, so changing direction never fades a visible step.
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
            step.enteredFromAbove = rect.bottom <= 0;
            reveal.pause(0);
          } else {
            // Keep the original 50–80% segment timing on the way down.
            const segment = (filled - start) / (end - start);
            const entrance = step.enteredFromAbove
              ? rect.bottom / (Math.min(rect.height, window.innerHeight) * 0.3)
              : (segment - 0.5) / 0.3;
            const current = reveal.progress();
            if (entrance > current) {
              reveal.progress(Math.min(entrance, 1));
            } else if (current > 0 && current < 1 && entrance < current - 0.001) {
              // Finish a partial reveal if scrolling reverses mid-entrance.
              reveal.play();
            }
          }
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
    <div className="relative">
      <div aria-hidden className="absolute inset-y-0 left-5 w-0.5 -translate-x-1/2 bg-navy/15 md:left-1/2">
        <div ref={fill} className="h-full origin-top bg-navy motion-safe:[transform:scaleY(0)]" />
      </div>
      <ol ref={list} className="relative">
        {items.map((item, index) => (
          <TimelineStep key={item.title} index={index} {...item} />
        ))}
      </ol>
    </div>
  );
}
