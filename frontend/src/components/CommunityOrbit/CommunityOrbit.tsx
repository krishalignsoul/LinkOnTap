"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUp, CircleCheck } from 'lucide-react';

export type OrbitRing = 'outer' | 'inner';

interface OrbitBase {
  ring: OrbitRing;
  angle: number;
  desktopOnly?: boolean;
}

export interface OrbitAvatarItem extends OrbitBase {
  kind: 'avatar';
  src: string;
  alt?: string;
  color: string;
  size?: number;
}

export interface OrbitPillItem extends OrbitBase {
  kind: 'pill';
  icon: ReactNode;
  label: string;
}

export interface OrbitCardItem extends OrbitBase {
  kind: 'card';
  emoji: ReactNode;
  badge?: string | number;
}

export interface OrbitStatusItem extends OrbitBase {
  kind: 'status';
  label: string;
}

export interface OrbitCheckItem extends OrbitBase {
  kind: 'check';
}

export type OrbitItem =
  | OrbitAvatarItem
  | OrbitPillItem
  | OrbitCardItem
  | OrbitStatusItem
  | OrbitCheckItem;

export interface OrbitStat {
  value: string;
  label: string;
}

export interface OrbitTag {
  icon: ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface CommunityOrbitProps {
  items: OrbitItem[];
  stats?: OrbitStat[];
  children?: ReactNode;
  headline: ReactNode;
  tags?: OrbitTag[];
  minScale?: number;
  className?: string;
}

const STAGE_W = 1200;
const STAGE_H = 490;
const CENTER = { x: 600, y: 620 };
const RADIUS: Record<OrbitRing, number> = { outer: 492, inner: 404 };

function positionOnRing(ring: OrbitRing, angle: number): CSSProperties {
  const rad = (angle * Math.PI) / 180;
  const r = RADIUS[ring];
  return {
    left: `${((CENTER.x + r * Math.cos(rad)) / STAGE_W) * 100}%`,
    top: `${((CENTER.y - r * Math.sin(rad)) / STAGE_H) * 100}%`,
  };
}

// Intersect each circle with the bottom edge of the illustration.
function arcPath(r: number) {
  const dy = CENTER.y - STAGE_H;
  const dx = Math.sqrt(r * r - dy * dy);
  return `M ${CENTER.x - dx} ${STAGE_H} A ${r} ${r} 0 0 1 ${CENTER.x + dx} ${STAGE_H}`;
}

function OrbitAvatar({ src, alt, color, size = 72 }: OrbitAvatarItem) {
  return (
    <div
      className="max-md:max-h-12 max-md:max-w-12 rounded-full border border-navy/10 bg-white p-[3px] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
      style={{ width: size, height: size }}
    >
      <div
        className="h-full w-full overflow-hidden rounded-full"
        style={{ backgroundColor: color }}
      >
        <Image
          width={size}
          height={size}
          unoptimized
          src={src}
          alt={alt ?? ''}
          draggable={false}
          className="h-full w-full select-none object-cover"
        />
      </div>
    </div>
  );
}

function OrbitPill({ icon, label }: OrbitPillItem) {
  return (
    <div className="flex min-h-[27px] items-center gap-2 whitespace-nowrap rounded-full border border-navy/10 bg-white py-[5px] px-2.5 text-[12.5px] font-medium text-navy shadow-[0_2px_6px_rgba(0,0,0,0.05)]">
      <span className="flex shrink-0 items-center text-[13px] leading-none">{icon}</span>
      <span className="leading-none">{label}</span>
    </div>
  );
}

function OrbitCard({ emoji, badge }: OrbitCardItem) {
  return (
    <div className="relative flex size-11 md:size-[52px] items-center justify-center rounded-xl border border-navy/10 bg-white text-navy text-[22px] leading-none shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
      <span className="select-none">{emoji}</span>
      {badge !== undefined && (
        <span className="absolute -bottom-[5px] -right-2 flex h-[18px] items-center gap-0.5 rounded-[5px] border border-navy/10 bg-white px-1.5 text-[10px] font-medium leading-none text-[#7a7a7a] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
          <ArrowUp size={9} strokeWidth={2.2} />
          {badge}
        </span>
      )}
    </div>
  );
}

function OrbitStatus({ label }: OrbitStatusItem) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-sm">
      <CircleCheck size={17} />
      {label}
    </div>
  );
}

function OrbitCheck() {
  return (
    <div className="grid size-[50px] place-items-center rounded-full bg-navy text-white shadow-sm">
      <CircleCheck size={24} />
    </div>
  );
}

function renderItem(item: OrbitItem) {
  switch (item.kind) {
    case 'avatar':
      return <OrbitAvatar {...item} />;
    case 'pill':
      return <OrbitPill {...item} />;
    case 'card':
      return <OrbitCard {...item} />;
    case 'status':
      return <OrbitStatus {...item} />;
    case 'check':
      return <OrbitCheck />;
  }
}

function splitValue(value: string) {
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!m) return null;
  const raw = m[2].replace(/,/g, '');
  const decimals = (raw.split('.')[1] ?? '').length;
  return { prefix: m[1], target: parseFloat(raw), decimals, suffix: m[3] };
}

function CountUp({ value, delay }: { value: string; delay: number }) {
  const parts = useMemo(() => splitValue(value), [value]);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!parts) return;
    const controls = animate(0, parts.target, {
      delay,
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(v),
    });
    return () => controls.stop();
  }, [parts, delay]);

  if (!parts) return <>{value}</>;
  return (
    <>
      {parts.prefix}
      {n.toFixed(parts.decimals)}
      {parts.suffix}
    </>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

export default function CommunityOrbit({
  items,
  stats = [],
  children,
  headline,
  tags = [],
  minScale = 0.6,
  className,
}: CommunityOrbitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const reducedMotion = useReducedMotion();
  const inView = useInView(frameRef, { once: true, amount: 0.2 });
  const show = reducedMotion || inView;

  return (
    <section
      aria-labelledby={headingId}
      className={`overflow-hidden bg-paper pb-16 text-navy sm:pb-24 ${className ?? ""}`}
    >
      <div
        ref={frameRef}
        aria-hidden="true"
        className="relative mx-auto max-w-[1200px] overflow-hidden"
      >
        <div
          className="relative left-1/2 w-full -translate-x-1/2"
          style={{
            minWidth: STAGE_W * minScale,
            aspectRatio: `${STAGE_W} / ${STAGE_H}`,
          }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
            fill="none"
            style={{
              maskImage: 'linear-gradient(to bottom, #000 62%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 62%, transparent 100%)',
            }}
          >
            {Object.values(RADIUS).map((radius, index) => (
              <motion.path
                key={radius}
                d={arcPath(radius)}
                className="stroke-sky/50"
                strokeWidth={2}
                initial={false}
                animate={{ pathLength: show ? 1 : 0 }}
                transition={reducedMotion ? { duration: 0 } : {
                  duration: 1.4, ease: "easeOut", delay: index * 0.1,
                }}
              />
            ))}
          </svg>

          {items.map((item, i) => (
            <motion.div
              key={i}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${item.desktopOnly ? "hidden sm:block" : ""}`}
              style={positionOnRing(item.ring, item.angle)}
              initial={false}
              animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.7 }}
              transition={reducedMotion ? { duration: 0 } : {
                duration: 0.5, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                animate={inView && !reducedMotion ? { y: [0, -4, 0] } : undefined}
                transition={{
                  duration: 4 + (i % 4) * 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: (i * 0.4) % 2,
                }}
                whileHover={reducedMotion ? undefined : { scale: 1.06 }}
              >
                {renderItem(item)}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {stats.length > 0 && (
        <div className="relative mx-auto -mt-4 grid max-w-[780px] grid-cols-2 gap-x-6 gap-y-6 px-4 pb-10 sm:-mt-[clamp(48px,7vw,96px)] sm:grid-cols-4 sm:gap-x-6">
          {stats.map((stat, index) => (
            <div key={stat.label} className="grid content-start gap-2 text-center">
              <span className="text-3xl font-semibold tracking-tight tabular-nums text-navy sm:text-5xl">
                {inView && !reducedMotion
                  ? <CountUp value={stat.value} delay={0.9 + index * 0.12} />
                  : stat.value}
              </span>
              <span className="mx-auto max-w-[18ch] text-xs leading-snug text-ink sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className={`relative mx-auto w-[92%] max-[960px]:portrait:w-[88%] max-[559px]:w-[88%] lg:w-[87%] text-center ${stats.length ? "" : "-mt-[clamp(48px,10vw,128px)]"}`}>
        <motion.h2
          id={headingId}
          initial={false}
          animate={show ? { y: 0 } : { y: 14 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[20ch] text-balance !text-[length:var(--font-size-title-section)]"
        >
          {headline}
        </motion.h2>
        {children}
      </div>

      {tags.length > 0 && (
        <div className="mx-auto mt-[35px] grid max-w-[1040px] grid-cols-2 gap-2.5 px-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
          {tags.map((t, i) => {
            const Tag = (t.href ? motion.a : motion.button) as typeof motion.a;
            return (
              <Tag
                key={t.label}
                {...(t.href ? { href: t.href } : { type: 'button' as const })}
                onClick={t.onClick}
                variants={reveal}
                initial="hidden"
                animate="show"
                transition={{ duration: 0.5, delay: 1.6 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="group flex min-h-10 items-center justify-start gap-2 rounded-full border border-navy/10 bg-white px-1.5 py-1.5 pr-3 text-left text-[12px] font-medium leading-tight text-navy shadow-[0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-200 hover:border-black/[0.14] hover:shadow-[0_6px_16px_-6px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7d3e]/40 active:shadow-none sm:h-10 sm:gap-2.5 sm:py-0 sm:pr-4 sm:text-[14px]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper text-navy transition-colors group-hover:bg-navy group-hover:text-white [&>svg]:h-[15px] [&>svg]:w-[15px]">
                  {t.icon}
                </span>
                <span>{t.label}</span>
              </Tag>
            );
          })}
        </div>
      )}
    </section>
  );
}

export { CommunityOrbit as Component };
