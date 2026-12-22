"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container/Container";
import { extraFeatures } from "@/content/LandingPanel/Features/extraFeatures";

const gridAreaClasses = [
  "col-[1/2] row-[3/11] max-[820px]:col-auto max-[820px]:row-auto max-[820px]:aspect-[4/5] max-[480px]:aspect-square",
  "col-[2/3] row-[1/8] max-[820px]:col-auto max-[820px]:row-auto max-[820px]:aspect-[4/5] max-[480px]:aspect-square",
  "col-[2/3] row-[8/13] max-[820px]:col-auto max-[820px]:row-auto max-[820px]:aspect-[4/5] max-[480px]:aspect-square",
  "col-[3/4] row-[5/13] min-[821px]:top-4 max-[820px]:col-auto max-[820px]:row-auto max-[820px]:aspect-[4/5] max-[480px]:aspect-square",
] as const;

export default function ExtraFeatures() {
  const [activeTile, setActiveTile] = useState<string | null>(null);

  return (
    <section
      className="bg-white py-[clamp(24px,3svh,48px)]"
      aria-labelledby="extra-features-title"
    >
      <Container className="grid h-[clamp(500px,calc(100svh-clamp(72px,5.6vw,94px)-clamp(48px,6svh,96px)),760px)] grid-cols-[1.08fr_1fr_1fr] grid-rows-[repeat(12,minmax(0,1fr))] gap-[clamp(14px,1.8vw,28px)] max-[820px]:h-auto max-[820px]:grid-cols-2 max-[820px]:grid-rows-none max-[480px]:grid-cols-1">
        <motion.h2
          id="extra-features-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="col-[3/4] row-[1/5] self-center text-[length:var(--font-size-title-extra-features,clamp(34px,3.65vw,52px))] text-balance max-[820px]:col-span-full max-[820px]:row-auto max-[820px]:mb-3 max-[820px]:text-center"
        >
          {extraFeatures.heading}
        </motion.h2>

        {extraFeatures.tiles.map(({ label, description, src, icon }, index) => {
          const isActive = activeTile === src;

          return (
            <motion.figure
              key={src}
              data-active={isActive}
              tabIndex={0}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.35, ease: "easeOut" } }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() =>
                setActiveTile((prev) => (prev === src ? null : src))
              }
              className={`group relative cursor-pointer overflow-hidden rounded-[clamp(22px,3vw,48px)] bg-paper transition-[box-shadow] duration-[350ms] ease-in-out hover:shadow-lg focus-visible:shadow-lg data-[active=true]:shadow-lg ${gridAreaClasses[index] ?? ""}`}
            >
              <Image
                src={src}
                alt={label}
                fill
                sizes="(max-width: 480px) 90vw, (max-width: 820px) 44vw, (max-width: 1400px) 28vw, 392px"
                className={`object-cover transition-transform duration-[350ms] ease-in-out ${index === 2 ? "object-[center_65%]" : ""}`}
              />
              <figcaption className="absolute inset-x-[6%] bottom-[clamp(14px,1.5vw,24px)] block rounded-[24px] border border-navy/10 bg-white/90 px-[1.15em] py-[0.9em] text-[length:var(--font-size-text-caption-lg,clamp(14px,1.15vw,17px))] leading-[1.3] font-bold text-navy backdrop-blur-[16px] transition-[background,box-shadow] duration-[350ms] ease-in-out group-hover:bg-white group-hover:shadow-md group-focus-visible:bg-white group-focus-visible:shadow-md group-data-[active=true]:bg-white group-data-[active=true]:shadow-md max-[820px]:px-[1em] max-[820px]:py-[0.75em]">
                <div className="flex items-center justify-between gap-[10px]">
                  <span className="flex min-w-0 items-center gap-[10px]">
                    <svg
                      aria-hidden
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="flex-none"
                    >
                      <path d={icon} />
                    </svg>
                    <span>{label}</span>
                  </span>

                  <span
                    aria-hidden
                    className="inline-flex size-7 flex-none items-center justify-center rounded-full bg-paper text-navy transition-[background-color,color,transform] duration-[350ms] ease-in-out group-hover:translate-x-[2px] group-hover:bg-navy group-hover:text-white group-focus-visible:translate-x-[2px] group-focus-visible:bg-navy group-focus-visible:text-white group-data-[active=true]:translate-x-[2px] group-data-[active=true]:bg-navy group-data-[active=true]:text-white"
                  >
                    <ArrowRight className="size-3.5" />
                  </span>
                </div>

                <div className="mt-0 grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,margin-top] duration-[350ms] ease-in-out group-hover:mt-[10px] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:mt-[10px] group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 group-data-[active=true]:mt-[10px] group-data-[active=true]:grid-rows-[1fr] group-data-[active=true]:opacity-100">
                  <span className="block min-h-0 overflow-hidden font-[family-name:var(--font-description)] text-[clamp(12.5px,0.95vw,14px)] leading-[1.45] font-medium text-ink/78">
                    {description}
                  </span>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </Container>
    </section>
  );
}
