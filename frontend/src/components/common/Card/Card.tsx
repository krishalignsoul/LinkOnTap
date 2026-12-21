import React from "react";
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

export default Card;
