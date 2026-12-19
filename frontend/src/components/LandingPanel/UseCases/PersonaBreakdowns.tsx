"use client";

import { type CSSProperties, useRef } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Link2,
  MousePointer2,
  QrCode,
  ScanLine,
  StickyNote,
  Tag,
  Users,
} from "lucide-react";
import Container from "@/components/common/Container/Container";
import DownloadButton from "@/components/LandingPanel/layout/DownloadButton";
import {
  personaBreakdowns,
  personaBreakdownsSection,
  type PersonaItem,
} from "@/content/LandingPanel/UseCases/personas";
import { cn } from "@/lib/utils";

const personaIcons = [Briefcase, ScanLine, Link2, Bookmark] as const;

interface StickyPersonaCardProps {
  persona: PersonaItem;
  index: number;
  total: number;
  onJumpToStep: (targetIndex: number) => void;
}

function StickyPersonaCard({
  persona,
  index,
  total,
  onJumpToStep,
}: StickyPersonaCardProps) {
  const Icon = personaIcons[index] ?? Users;
  const stepVars = {
    "--step": index,
    "--remaining": total - 1 - index,
  } as CSSProperties;

  return (
    <div
      id={`persona-${persona.id}`}
      style={stepVars}
      className="persona-how-step scroll-mt-[clamp(72px,5.6vw,94px)] max-[760px]:scroll-mt-[66px]"
    >
      {index === 0 ? (
        <div className="persona-how-heading">
          <h2
            id="persona-breakdowns-heading"
            className="text-[var(--color-navy)]"
          >
            {personaBreakdownsSection.title}
          </h2>
        </div>
      ) : null}

      <article className="persona-how-card grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_-12px_40px_color-mix(in_srgb,var(--color-navy)_10%,transparent)]">
        {/* Left column: Segmented index pill + copy + CTA */}
        <div className="lg:col-span-6 flex flex-col items-start justify-between px-6 pt-4 pb-6 sm:px-9 sm:pt-5 sm:pb-9 lg:px-11 lg:pt-6 lg:pb-11">
          <div>
            {/* Segmented overlapping tab index strip */}
            <div className="mb-5 inline-flex items-center">
              {personaBreakdowns.slice(0, index).map((prevPersona, i) => (
                <motion.button
                  key={prevPersona.id}
                  type="button"
                  onClick={() => onJumpToStep(i)}
                  title={prevPersona.filterLabel}
                  aria-label={`Jump to ${prevPersona.filterLabel}`}
                  style={{ zIndex: i + 1 }}
                  whileHover={{ x: -2 }}
                  className="relative -mr-4 h-8 sm:h-9 w-8 rounded-xl bg-[var(--color-paper)] border-[1.5px] border-[var(--color-card)] cursor-pointer transition-colors hover:bg-[var(--color-sky)]/25"
                />
              ))}

              <motion.button
                type="button"
                onClick={() => onJumpToStep(index)}
                initial={{ x: index > 0 ? -14 : 0, opacity: 0.85 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="relative z-20 inline-flex items-center gap-2 h-8 sm:h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 sm:px-4 text-xs sm:text-sm font-semibold text-[var(--color-navy)] whitespace-nowrap cursor-pointer"
              >
                <Icon className="size-3.5 shrink-0 text-[var(--color-navy)]" />
                <span>{persona.filterLabel}</span>
              </motion.button>

              {personaBreakdowns.slice(index + 1).map((nextPersona, j) => (
                <motion.button
                  key={nextPersona.id}
                  type="button"
                  onClick={() => onJumpToStep(index + 1 + j)}
                  title={nextPersona.filterLabel}
                  aria-label={`Jump to ${nextPersona.filterLabel}`}
                  style={{ zIndex: total - (index + 1 + j) }}
                  whileHover={{ x: 2 }}
                  className="relative -ml-4 h-8 sm:h-9 w-8 rounded-xl bg-[var(--color-paper)] border-[1.5px] border-[var(--color-card)] cursor-pointer transition-colors hover:bg-[var(--color-sky)]/25"
                />
              ))}
            </div>

            <h3 className="font-[family-name:var(--font-heading)] font-bold text-[var(--color-navy)] !text-[length:var(--font-size-title-subsection,clamp(24px,2.5vw,38px))] !leading-[1.12] !tracking-[-0.03em]">
              {persona.title}
            </h3>

            <p className="mt-4 font-[family-name:var(--font-description)] text-[var(--color-ink)]/80 !text-[length:var(--font-size-desc-lead,clamp(15px,1.15vw,18px))] !leading-[1.55] max-w-[46ch]">
              {persona.description}
            </p>
          </div>

          <div className="mt-7 flex flex-col items-start gap-5">
            {/* Quick scenario tags */}
            <div className="flex flex-wrap gap-2">
              {persona.visual.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-paper)] px-3 py-1 text-xs font-semibold text-[var(--color-navy)]"
                >
                  <Tag className="size-3 text-[var(--color-sky)]" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            {/* Subtle Get started CTA */}
            <DownloadButton
              label={persona.ctaLabel}
              variant="underline"
              className="text-sm sm:text-base font-bold text-[var(--color-navy)]"
            />
          </div>
        </div>

        {/* Right column: Full-height scenario visual panel */}
        <div className="lg:col-span-6 flex border-t border-[var(--color-border)] lg:border-l lg:border-t-0 bg-[var(--color-paper)]/65">
          <div className="relative w-full flex flex-col justify-between overflow-hidden">
            {/* Top color accent band */}
            <div
              aria-hidden
              className={cn("h-3 w-full", persona.tabBarStyle)}
            />

            <div className="p-5 sm:p-8 flex-1 flex flex-col justify-center">
              {/* Background capability tile grid */}
              <div
                aria-hidden
                className="grid grid-cols-3 gap-2.5 sm:gap-3 opacity-35 select-none"
              >
                {persona.visual.tiles.map((tile, tIdx) => (
                  <div
                    key={tile}
                    className={cn(
                      "h-16 sm:h-20 rounded-xl border border-[var(--color-border)] flex flex-col items-center justify-center gap-1 text-xs font-bold",
                      tIdx === 1
                        ? "bg-[var(--color-navy)] text-[var(--color-white)]"
                        : "bg-[var(--color-card)] text-[var(--color-navy)]"
                    )}
                  >
                    <QrCode className="size-4 opacity-70" />
                    <span>{tile}</span>
                  </div>
                ))}
              </div>

              {/* Foreground floating scenario card + note popover */}
              <div className="relative z-10 -mt-24 sm:-mt-28 flex flex-col gap-3">
                <div className="ml-auto w-full sm:w-[90%] rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-5 shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-sky)]">
                        <StickyNote className="size-3.5" />
                        <span>{persona.visual.highlightSubtitle}</span>
                      </div>
                      <div className="mt-1 text-base sm:text-lg font-bold text-[var(--color-navy)]">
                        {persona.visual.highlightTitle}
                      </div>
                    </div>
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-paper)] text-[var(--color-navy)]">
                      <Icon className="size-4" />
                    </span>
                  </div>

                  <div className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--color-ink)]/80">
                    {persona.visual.noteText}
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    {persona.visual.tags.map((tag, tagIdx) => (
                      <span
                        key={tag}
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold border",
                          tagIdx === 0
                            ? "border-[var(--color-navy)]/20 bg-[var(--color-ivory)] text-[var(--color-navy)]"
                            : "border-[var(--color-sky)]/40 bg-[var(--color-sky)]/20 text-[var(--color-navy)]"
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Floating LinkOnTap dark action badge + cursor */}
                <div className="relative flex items-center justify-end pr-2 sm:pr-6">
                  <MousePointer2
                    aria-hidden
                    className="size-4 fill-[var(--color-navy)] text-[var(--color-navy)] -rotate-12 mr-1 -mt-5"
                  />
                  <div className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-navy)] px-4 py-2 text-xs font-bold text-[var(--color-white)] shadow-md">
                    <CheckCircle2 className="size-3.5 text-[var(--color-sky)]" />
                    <span>{persona.visual.actionPill}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function PersonaBreakdowns() {
  const deckRef = useRef<HTMLDivElement>(null);

  const handleJumpToStep = (targetIndex: number) => {
    const deck = deckRef.current;
    if (!deck) return;
    const stepEl = deck.children[targetIndex] as HTMLElement | undefined;
    if (!stepEl) return;

    // For step 0 scroll straight to top of deck; for later steps compute natural document offset
    if (targetIndex === 0) {
      const deckTop =
        deck.getBoundingClientRect().top + window.scrollY;
      const bar =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--bar")
        ) || 76;
      window.scrollTo({ top: Math.max(0, deckTop - bar), behavior: "smooth" });
      return;
    }

    stepEl.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-labelledby="persona-breakdowns-heading"
      className="persona-how-section relative overflow-x-clip bg-[var(--color-paper)]"
    >
      <Container>
        <div ref={deckRef} className="persona-how-deck flex flex-col">
          {personaBreakdowns.map((persona, index) => (
            <StickyPersonaCard
              key={persona.id}
              persona={persona}
              index={index}
              total={personaBreakdowns.length}
              onJumpToStep={handleJumpToStep}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
