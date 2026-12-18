"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FigmaHeroCursor {
  name: string;
  action: string;
  position?: "top-right" | "bottom-left";
  color?: "navy" | "sky";
}

export interface FigmaBrandHeroProps {
  /** Top pill label shown above the stacked display headline. */
  badge?: string;
  /** Accessible full headline rendered as screen-reader-only h1 when used as a hero. */
  accessibleHeadline?: string;
  /** Lines rendered above the highlighted bounding-box line. */
  topLines?: readonly string[];
  /** Word or phrase highlighted inside the Figma bounding box with 4 corner handles. */
  highlightedText?: string;
  /** Lines rendered below the highlighted bounding-box line. */
  bottomLines?: readonly string[];
  /** Optional interactive filter pills rendered below the headline stack. */
  filterPills?: readonly string[];
  /** Controlled active filter pill value. */
  activeFilter?: string;
  /** Callback invoked when a filter pill is clicked. */
  onFilterChange?: (pill: string) => void;
  /** Optional primary/secondary action elements rendered below the headline / pills. */
  actions?: ReactNode;
  /** Label for the interactive bottom replay badge (set null to hide). */
  replayLabel?: string | null;
  /** Floating multiplayer Figma cursors. */
  cursors?: readonly FigmaHeroCursor[];
  /** Additional classes merged onto the outer hero canvas. */
  className?: string;
}

const defaultCursors: readonly FigmaHeroCursor[] = [
  {
    name: "Sarah",
    action: "Editing copy",
    position: "top-right",
    color: "navy",
  },
  {
    name: "Alex",
    action: "Targeted Ads",
    position: "bottom-left",
    color: "sky",
  },
];

const cornerHandlePositions = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-bottom-1 -right-1",
] as const;

export function FigmaBrandHero({
  badge = "Websites + Branding Studio",
  accessibleHeadline,
  topLines = ["YOUR BRAND", "DESERVES A"],
  highlightedText = "WORLD-CLASS",
  bottomLines = ["DIGITAL", "PRESENCE."],
  filterPills,
  activeFilter,
  onFilterChange,
  actions,
  replayLabel = "DESIGN. BUILD. GROW. ⟳",
  cursors = defaultCursors,
  className,
}: FigmaBrandHeroProps) {
  // State to trigger an instant re-render/replay of all animations on click
  const [animationKey, setAnimationKey] = useState(0);
  const [internalFilter, setInternalFilter] = useState<string>(
    filterPills?.[0] ?? ""
  );

  const selectedFilter = activeFilter ?? internalFilter;

  const handleReplay = () => {
    setAnimationKey((prev) => prev + 1);
  };

  const handleSelectFilter = (pill: string) => {
    if (activeFilter === undefined) {
      setInternalFilter(pill);
    }
    onFilterChange?.(pill);
  };

  return (
    <div
      key={animationKey}
      className={cn(
        "relative isolate z-0 w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-8 px-4 sm:px-8 overflow-visible my-auto",
        className
      )}
    >
      {accessibleHeadline ? (
        <h1 className="sr-only">{accessibleHeadline}</h1>
      ) : null}

      {/* Top Pill */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-4 flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-border)] bg-[var(--color-muted)]/90 backdrop-blur-md text-[11px] font-semibold text-[var(--color-navy)] shadow-xs"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--color-sky)] animate-pulse" />
        <span>{badge}</span>
      </motion.div>

      {/* Main Bold Stack */}
      <div
        aria-hidden={Boolean(accessibleHeadline)}
        className="flex flex-col items-center font-[family-name:var(--font-heading)] font-black tracking-tighter text-3xl sm:text-5xl md:text-6xl text-[var(--color-navy)] leading-[0.95] text-center select-none z-10"
      >
        {topLines.map((line, idx) => (
          <motion.span
            key={`${line}-${idx}`}
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.15 + idx * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        ))}

        {/* Highlighted Bounding Box Row */}
        <div className="relative my-1.5 px-3 py-1">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 1.0,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.35,
            }}
            className="absolute inset-0 bg-[var(--color-sky)]/30 origin-left border border-[var(--color-navy)] shadow-xs"
          />

          {/* 4 Figma-style Corner Handles */}
          {cornerHandlePositions.map((pos, i) => (
            <motion.span
              key={pos}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.4,
                delay: 0.7 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`absolute ${pos} w-2 h-2 bg-[var(--color-card)] border border-[var(--color-navy)] z-20`}
            />
          ))}
          <span className="relative z-10 text-[var(--color-navy)]">
            {highlightedText}
          </span>
        </div>

        {bottomLines.map((line, idx) => (
          <motion.span
            key={`${line}-${idx}`}
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.45 + idx * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        ))}
      </div>

      {/* Optional Filter Pills */}
      {filterPills && filterPills.length > 0 ? (
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-2.5"
          role="group"
          aria-label="Use case categories"
        >
          {filterPills.map((pill) => {
            const isActive = selectedFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectFilter(pill)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer select-none",
                  isActive
                    ? "bg-[var(--color-primary)] text-[var(--color-secondary)] border-[var(--color-primary)] shadow-sm"
                    : "bg-[var(--color-muted)] text-[var(--color-primary)] border-[var(--color-border)] hover:border-[var(--color-primary)]"
                )}
              >
                {pill}
              </button>
            );
          })}
        </motion.div>
      ) : null}

      {/* Floating Multiplayer Cursors */}
      {cursors.map((cursor, index) => {
        const isTopRight =
          (cursor.position ?? (index === 0 ? "top-right" : "bottom-left")) ===
          "top-right";
        const isNavy =
          (cursor.color ?? (index === 0 ? "navy" : "sky")) === "navy";

        return (
          <motion.div
            key={`${cursor.name}-${cursor.action}`}
            initial={{ opacity: 0, scale: 0.8, x: isTopRight ? 20 : -20 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: isTopRight ? [0, 8, -4, 0] : [0, -8, 6, 0],
              y: isTopRight ? [0, -6, 3, 0] : [0, 8, -4, 0],
            }}
            transition={{
              opacity: {
                duration: 0.8,
                delay: isTopRight ? 0.6 : 0.7,
                ease: [0.16, 1, 0.3, 1],
              },
              x: {
                duration: isTopRight ? 6 : 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: isTopRight ? 0 : 0.8,
              },
              y: {
                duration: isTopRight ? 6 : 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: isTopRight ? 0 : 0.8,
              },
            }}
            className={cn(
              "hidden sm:flex absolute z-30 items-center pointer-events-none scale-90 sm:scale-100",
              isTopRight
                ? "right-4 sm:right-8 top-10 sm:top-12"
                : "left-4 sm:left-8 bottom-10 sm:bottom-14"
            )}
          >
            <svg
              className={cn(
                "w-4 h-4 drop-shadow -rotate-12",
                isNavy
                  ? "text-[var(--color-navy)] fill-[var(--color-navy)]"
                  : "text-[var(--color-sky)] fill-[var(--color-sky)]"
              )}
              viewBox="0 0 24 24"
            >
              <path d="M5.653 3.125a1 1 0 0 1 1.34-1.34l14.5 9.5a1 1 0 0 1 .046 1.705l-6.046 4.031-2.915 5.83a1 1 0 0 1-1.745.18l-3.5-5.5-5.228-2.614a1 1 0 0 1-.107-1.792l14.002-9.335z" />
            </svg>
            <div
              className={cn(
                "ml-1 px-2.5 py-0.5 rounded-md rounded-tl-none text-[10px] font-bold shadow-md flex items-center gap-1 whitespace-nowrap",
                isNavy
                  ? "bg-[var(--color-navy)] text-[var(--color-white)]"
                  : "bg-[var(--color-sky)] text-[var(--color-ink)]"
              )}
            >
              <span>{cursor.name}</span>
              <span className="text-[8px] opacity-80 font-normal">
                {cursor.action}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Actions & Bottom Replay Badge */}
      {(actions || replayLabel) ? (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mt-8 flex flex-col items-center gap-3"
        >
          {actions ? <div>{actions}</div> : null}

          {replayLabel ? (
            <button
              type="button"
              onClick={handleReplay}
              className="px-5 py-1.5 rounded-full bg-[var(--color-paper)] border border-[var(--color-border)] text-[10px] font-black tracking-widest uppercase text-[var(--color-navy)] shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer select-none"
              title="Click to replay animation"
            >
              {replayLabel}
            </button>
          ) : null}
        </motion.div>
      ) : null}
    </div>
  );
}

export default FigmaBrandHero;
