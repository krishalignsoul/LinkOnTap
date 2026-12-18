"use client";

import React from "react";
import Link from "next/link";
import { themeConfig } from "@/config/theme.config";
import { cn } from "@/lib/utils";

export type NavItem = readonly [label: string, href: string];
export type NavbarVariant = "navy" | "paper" | "ivory" | "white";
export type NavbarSize = "sm" | "md" | "lg";

export interface NavbarProps {
  items: readonly NavItem[];
  currentPath?: string | null;
  open: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
  toggleRef?: React.RefObject<HTMLButtonElement | null>;
  variant?: NavbarVariant;
  size?: NavbarSize;
  ariaLabel?: string;
  navId?: string;
  className?: string;
}

const variantStyles: Record<
  NavbarVariant,
  { nav: string; link: string; active: string; toggle: string }
> = {
  navy: {
    nav: "max-[960px]:bg-navy max-[960px]:text-paper",
    link: "text-paper hover:underline underline-offset-[5px]",
    active: "text-white underline underline-offset-[5px]",
    toggle: "text-paper",
  },
  paper: {
    nav: "max-[960px]:bg-paper max-[960px]:text-ink",
    link: "text-ink hover:underline underline-offset-[5px]",
    active: "text-navy underline underline-offset-[5px]",
    toggle: "text-navy",
  },
  ivory: {
    nav: "max-[960px]:bg-ivory max-[960px]:text-ink",
    link: "text-ink hover:underline underline-offset-[5px]",
    active: "text-navy underline underline-offset-[5px]",
    toggle: "text-navy",
  },
  white: {
    nav: "max-[960px]:bg-white max-[960px]:text-ink",
    link: "text-ink hover:underline underline-offset-[5px]",
    active: "text-navy underline underline-offset-[5px]",
    toggle: "text-navy",
  },
};

const sizeStyles: Record<NavbarSize, string> = {
  sm: "gap-4 min-[961px]:gap-7 text-sm",
  md: "gap-5 min-[961px]:gap-[clamp(22px,3vw,58px)] text-[length:var(--font-size-text-nav,15px)]",
  lg: "gap-6 min-[961px]:gap-14 text-base",
};

/** Responsive navigation bar controlled via variant and size props. */
export function Navbar({
  items,
  currentPath,
  open,
  onToggle,
  onNavigate,
  toggleRef,
  variant = themeConfig.defaultHeaderVariant,
  size = themeConfig.defaultNavbarSize,
  ariaLabel = "Main",
  navId = "links",
  className,
}: NavbarProps) {
  const styles = variantStyles[variant];

  return (
    <>
      <button
        type="button"
        className={cn(
          "min-[961px]:hidden order-1 cursor-pointer p-1",
          styles.toggle
        )}
        ref={toggleRef}
        aria-controls={navId}
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={onToggle}
      >
        <svg width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={open ? "M4 4L20 20M20 4L4 20" : "M2 6H22M2 12H22M2 18H22"} />
        </svg>
      </button>
      <nav
        id={navId}
        aria-label={ariaLabel}
        className={cn(
          "items-center font-[family-name:var(--font-body)] font-bold",
          open
            ? "flex flex-col items-start absolute inset-x-0 top-full px-[4%] pt-4 pb-7"
            : "hidden min-[961px]:flex",
          styles.nav,
          sizeStyles[size],
          className
        )}
      >
        {items.map(([label, href]) => {
          const isActive = currentPath === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(styles.link, isActive && styles.active)}
              onClick={onNavigate}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default Navbar;
