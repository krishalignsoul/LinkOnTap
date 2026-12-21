"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  QrCode,
  Rocket,
  ScanLine,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import Container from "@/components/common/Container/Container";
import {
  type SupportCategory,
  supportHeroContent,
} from "@/content/LandingPanel/Support/supportHero";

const topicIcons = {
  "getting-started": Rocket,
  "scanning-organising": ScanLine,
  "creating-sharing": QrCode,
  "account-privacy": ShieldCheck,
} as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export default function SupportHero() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<SupportCategory>("All");
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    headline,
    subtitle,
    searchPlaceholder,
    clearButtonLabel,
    quickHelpHeading,
    quickHelpTopics,
    categories,
  } = supportHeroContent;

  const visibleTopics = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return quickHelpTopics.filter((topic) => {
      const matchesCategory =
        activeCategory === "All" || topic.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        topic.title.toLowerCase().includes(normalized) ||
        topic.lastUpdated.toLowerCase().includes(normalized) ||
        topic.category.toLowerCase().includes(normalized)
      );
    });
  }, [activeCategory, query, quickHelpTopics]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    inputRef.current?.focus();
  };

  return (
    <section
      aria-labelledby="support-hero-heading"
      className="flex min-h-[calc(100svh-clamp(72px,5.6vw,94px))] flex-col justify-center bg-paper py-[clamp(40px,5svh,72px)] text-navy"
    >
      <Container>
        {/* Header block (left-aligned) */}
        <div className="max-w-[680px]">
          <h1
            id="support-hero-heading"
            className="text-[length:var(--font-size-title-subpage-hero,clamp(36px,5vw,68px))] leading-[1.05] tracking-[-0.04em] text-navy text-balance"
          >
            {headline}
          </h1>
          <p className="mt-3 max-w-[58ch] font-[family-name:var(--font-description)] text-[length:var(--font-size-desc-section,clamp(16px,1.25vw,19px))] leading-[1.55] text-ink/80">
            {subtitle}
          </p>
        </div>

        {/* Filter bar (left segmented pills, right search input) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 pb-8 max-sm:mt-6 max-sm:pb-6">
          <div
            role="tablist"
            aria-label="Filter support topics"
            className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-navy/10 bg-white p-1 shadow-xs [scrollbar-width:none] sm:inline-flex [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-[family-name:var(--font-body)] text-[13px] font-medium whitespace-nowrap transition-colors sm:px-4 sm:text-sm ${
                    isActive
                      ? "bg-navy text-white"
                      : "text-ink/75 hover:text-navy"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex w-full max-w-[380px] items-center gap-2.5 rounded-full border border-navy/15 bg-white px-4 py-2 transition-colors focus-within:border-navy/40 focus-within:ring-2 focus-within:ring-navy/10 max-[760px]:max-w-full"
          >
            <Search
              size={16}
              aria-hidden="true"
              className="shrink-0 text-ink/55"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full min-w-0 bg-transparent font-[family-name:var(--font-body)] text-[13px] text-ink placeholder:truncate placeholder:text-ink/50 focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={clearButtonLabel}
                className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink/55 hover:text-navy"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </form>
        </div>

        {/* Horizontal resource cards grid */}
        <div className="mt-8">
          <h2 className="sr-only">{quickHelpHeading}</h2>
          {visibleTopics.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              {visibleTopics.map((topic) => {
                const Icon =
                  topicIcons[topic.id as keyof typeof topicIcons] ?? Rocket;
                const isSelected =
                  topic.category !== "All" && activeCategory === topic.category;
                return (
                  <motion.button
                    key={topic.id}
                    type="button"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setQuery("");
                      setActiveCategory(topic.category);
                    }}
                    className="group block cursor-pointer text-left"
                  >
                    <div
                      className={`flex h-full items-start justify-between gap-4 rounded-xl border bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-md ${
                        isSelected
                          ? "border-navy ring-1 ring-navy/15"
                          : "border-navy/10 hover:border-navy/25"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-paper text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold leading-snug tracking-[-0.02em] text-navy">
                            {topic.title}
                          </h3>
                          <p className="mt-0.5 font-[family-name:var(--font-description)] text-sm text-ink/70">
                            {topic.lastUpdated}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-navy/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy"
                      />
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <div className="rounded-xl border border-navy/10 bg-white px-6 py-10 text-center">
              <p className="font-[family-name:var(--font-heading)] text-base font-bold text-navy">
                No matching topics found
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="mt-3 cursor-pointer rounded-full bg-navy px-4 py-1.5 text-sm font-medium text-white hover:bg-navy/90"
              >
                {clearButtonLabel}
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
