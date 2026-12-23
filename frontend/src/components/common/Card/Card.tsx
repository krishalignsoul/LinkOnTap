"use client";

import React from "react";
import { Wifi } from "lucide-react";
import Button from "@/components/common/Button/Button";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type CardVariant = "ivory" | "white" | "paper" | "navy" | "dashed" | "outlined";
export type CardSize = "none" | "sm" | "md" | "lg" | "xl";
export type CardWidth = "sm" | "md" | "lg" | "xl" | "page" | "full";
export type CardRadius = "md" | "lg" | "xl";
export type CardElement = "div" | "article" | "section" | "li";

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: CardElement;
  variant?: CardVariant;
  size?: CardSize;
  width?: CardWidth;
  radius?: CardRadius;
}

const variantStyles: Record<CardVariant, string> = {
  ivory:
    "bg-ivory text-ink border border-navy/10 shadow-[0_18px_48px_-24px_rgba(31,58,95,0.24)]",

  white:
    "bg-white text-navy border border-transparent",

  paper:
    "bg-paper text-navy border border-navy/10",

  navy:
    "bg-navy text-white border border-transparent shadow-[0_16px_40px_-20px_rgba(31,58,95,0.45)]",

  dashed:
    "bg-ivory text-ink border-2 border-dashed border-sky",

  outlined:
    "bg-white text-ink border-2 border-navy shadow-[0_12px_24px_rgba(31,58,95,0.14)]",
};

const sizeStyles: Record<CardSize, string> = {
  none: "p-0",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-7",
  lg: "p-6 sm:p-8 lg:p-10",
  xl: "p-6 sm:p-10 lg:p-14",
};

const widthStyles: Record<CardWidth, string> = {
  sm: "w-full max-w-md mx-auto",
  md: "w-full max-w-2xl mx-auto",
  lg: "w-full max-w-5xl mx-auto",
  xl: "w-full max-w-7xl mx-auto",
  page: "w-[min(92%,1440px)] max-[960px]:portrait:w-[88%] max-[559px]:w-[88%] lg:w-[min(87%,1440px)] mx-auto",
  full: "w-full",
};

const radiusStyles: Record<CardRadius, string> = {
  md: "rounded-[clamp(24px,3vw,32px)]",
  lg: "rounded-[clamp(24px,3vw,50px)]",
  xl: "rounded-[clamp(24px,3vw,44px)]",
};

/** Shared card container controlling surface variant, padding size, width, and corner radius. */
export function Card({
  as: Component = "div",
  variant = themeConfig.defaultCardVariant,
  size = "md",
  width = "full",
  radius = themeConfig.defaultCardRadius,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        variantStyles[variant],
        sizeStyles[size],
        widthStyles[width],
        radiusStyles[radius],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

const finishes = {
  pvc: "bg-[radial-gradient(ellipse_at_top_right,var(--color-sky),transparent_58%),linear-gradient(145deg,var(--color-navy),#102743)] text-white tracking-[-0.07em]",
  wooden: "bg-[repeating-linear-gradient(176deg,#7843190a_0_1px,transparent_2px_5px),linear-gradient(110deg,#d9ae77,#f2d9b1_55%,#dbb480)] font-serif text-[#704720] tracking-[-0.05em]",
  metal: "bg-[linear-gradient(120deg,#151c22,#535d66_45%,#252d33_90%)] text-white tracking-[0.08em]",
  platinum: "bg-[repeating-linear-gradient(0deg,#fff3_0_1px,transparent_1px_3px),linear-gradient(115deg,#92979f,#f8f8f8_42%,#a2a7ae_78%,#dedfe1)] text-navy tracking-[0.12em]",
};

const tileStyles = {
  pvc: "bg-sky/65",
  wooden: "bg-[#c88458]",
  metal: "bg-[#c9c68b]",
  platinum: "bg-[#efb6cf]",
};

interface MaterialCardProps {
  product: {
    id: keyof typeof finishes;
    brand: string;
    name: string;
    description: string;
  };
  badge?: string;
  action: string;
  priceLabel: string;
  onAdd: () => void;
}

export function MaterialFace({ product }: { product: Pick<MaterialCardProps["product"], "id" | "brand"> }) {
  return (
    <span
      aria-hidden
      className={`relative flex aspect-[1.59] items-center justify-center rounded-[4cqw] text-[11cqw] font-semibold shadow-[inset_0_1px_2px_#ffffff80,0_2px_2px_#0002,-20px_16px_18px_-13px_#1f3a5f52] ${finishes[product.id]}`}
    >
      {product.brand}
      <Wifi className="absolute top-[10%] right-[6%] size-[12%] rotate-90" />
    </span>
  );
}

export function MaterialCard({ product, badge, action, priceLabel, onAdd }: MaterialCardProps) {
  const background = tileStyles[product.id];
  const descriptionId = React.useId();

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl bg-paper text-left text-ink transition-transform duration-[350ms] ease-[ease] motion-reduce:transition-none [--media-height:clamp(230px,22vw,264px)] md:h-[calc(var(--media-height)+132px)] md:motion-safe:hover:-translate-y-[6px]">
      <span className={`relative aspect-square w-full overflow-hidden rounded-b-2xl md:aspect-auto md:min-h-0 md:flex-1 ${background}`}>
        <span className="absolute inset-x-0 top-0 grid aspect-square place-items-center md:h-[var(--media-height)] md:aspect-auto">
          {badge && (
            <span className="absolute top-3 left-3 rounded-full bg-navy px-2.5 py-1 text-[10px] font-semibold text-white md:top-4 md:left-4 md:text-xs">
              {badge}
            </span>
          )}
          <span className="mt-5 w-[74%] max-w-[calc(var(--media-height)*1.05)] [container-type:inline-size] md:mt-0">
            <MaterialFace product={product} />
          </span>
        </span>
      </span>
      <span className="flex w-full flex-1 flex-col px-[clamp(10px,3vw,18px)] py-4 md:flex-none md:py-5">
        <span className="flex items-center justify-between gap-1.5 max-sm:flex-col max-sm:items-start max-sm:gap-1">
          <span className="font-serif text-[clamp(16px,4vw,22px)] leading-tight font-bold tracking-tight md:text-[clamp(22px,2vw,28px)]">{product.name}</span>
          <span className="shrink-0 font-bold text-navy max-sm:text-sm">{priceLabel}</span>
        </span>
        <span id={descriptionId} className="mt-2.5 grid grid-rows-[1fr] max-sm:mb-3.5 text-[13px] leading-[1.45] transition-[grid-template-rows,opacity,margin-top] duration-[350ms] ease-[ease] motion-reduce:transition-none md:pointer-fine:mt-0 md:pointer-fine:grid-rows-[0fr] md:pointer-fine:opacity-0 md:pointer-fine:group-hover:mt-2.5 md:pointer-fine:group-hover:grid-rows-[1fr] md:pointer-fine:group-hover:opacity-100 md:pointer-fine:group-focus-within:mt-2.5 md:pointer-fine:group-focus-within:grid-rows-[1fr] md:pointer-fine:group-focus-within:opacity-100">
          <span className="min-h-0 overflow-hidden">{product.description}</span>
        </span>
        <Button
          size="sm"
          fullWidth
          className="mt-auto sm:mt-3.5"
          aria-label={`${action}: ${product.name}`}
          aria-describedby={descriptionId}
          onClick={onAdd}
        >
          {action}
        </Button>
      </span>
    </article>
  );
}

export default Card;
