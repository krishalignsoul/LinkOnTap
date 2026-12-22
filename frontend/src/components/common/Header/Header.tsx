"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container, { type ContainerSize } from "@/components/common/Container/Container";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type NavItem = readonly [label: string, href: string];
export type HeaderVariant = "navy" | "paper" | "ivory" | "white";
export type HeaderSize = "sm" | "md" | "lg";
export type NavbarVariant = HeaderVariant;
export type NavbarSize = "sm" | "md" | "lg";

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: HeaderVariant;
  size?: HeaderSize;
  brand?: React.ReactNode;
  navigation?: readonly NavItem[];
  navSize?: NavbarSize;
  navigationEnd?: React.ReactNode;
  actions?: React.ReactNode;
  containerSize?: ContainerSize;
  ariaLabel?: string;
  navId?: string;
}

const variantStyles: Record<
  HeaderVariant,
  { header: string; nav: string; link: string; active: string; toggle: string }
> = {
  navy: {
    header: "[--header-bg:var(--color-navy)] bg-navy text-paper [&_.brand]:text-paper",
    nav: "max-[961px]:bg-navy max-[961px]:text-paper",
    link: "text-paper hover:underline underline-offset-[5px]",
    active: "text-white underline underline-offset-[5px]",
    toggle: "text-paper",
  },
  paper: {
    header: "[--header-bg:var(--color-paper)] bg-paper text-ink [&_.brand]:text-navy",
    nav: "max-[961px]:bg-paper max-[961px]:text-ink",
    link: "text-ink hover:underline underline-offset-[5px]",
    active: "text-navy underline underline-offset-[5px]",
    toggle: "text-navy",
  },
  ivory: {
    header: "[--header-bg:var(--color-ivory)] bg-ivory text-ink [&_.brand]:text-navy",
    nav: "max-[961px]:bg-ivory max-[961px]:text-ink",
    link: "text-ink hover:underline underline-offset-[5px]",
    active: "text-navy underline underline-offset-[5px]",
    toggle: "text-navy",
  },
  white: {
    header: "[--header-bg:var(--color-white)] bg-white text-ink [&_.brand]:text-navy",
    nav: "max-[961px]:bg-white max-[961px]:text-ink",
    link: "text-ink hover:underline underline-offset-[5px]",
    active: "text-navy underline underline-offset-[5px]",
    toggle: "text-navy",
  },
};

const sizeStyles: Record<HeaderSize, string> = {
  sm: "h-16",
  md: "h-[clamp(72px,5.6vw,94px)] max-[760px]:h-[66px]",
  lg: "h-20",
};

const navSizeStyles: Record<NavbarSize, string> = {
  sm: "gap-4 min-[961px]:gap-7 text-sm",
  md: "gap-5 min-[961px]:gap-[clamp(22px,3vw,58px)] text-[length:var(--font-size-text-nav,15px)]",
  lg: "gap-6 min-[961px]:gap-14 text-base",
};

/** Sticky site header with built-in responsive navigation controlled via variant, size, and containerSize props. */
export function Header({
  variant = themeConfig.defaultHeaderVariant,
  size = themeConfig.defaultHeaderSize,
  brand,
  navigation = [],
  navigationEnd,
  navSize = themeConfig.defaultNavbarSize,
  actions,
  containerSize = themeConfig.defaultContainerSize,
  ariaLabel = "Main",
  navId = "links",
  className,
  children,
  ...props
}: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const styles = variantStyles[variant];

  React.useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 961px)");
    const close = () => setOpen(false);
    const closeOutside = (event: PointerEvent) => {
      if (!toggle.current?.closest("header")?.contains(event.target as Node)) close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <header
      className={cn("sticky top-0 z-50", styles.header, className)}
      onClick={event => {
        if (open && (event.target as HTMLElement).closest("a")) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      {...props}
    >
      <Container
        size={containerSize}
        className={cn(
          "bar flex items-center justify-between gap-2.5 min-[761px]:gap-3.5 min-[961px]:gap-0",
          "[&_.brand]:max-[961px]:mr-auto",
          sizeStyles[size]
        )}
      >
        {brand}
        {navigation.length > 0 && (
          <>
            <button
              type="button"
              className={cn(
                "min-[961px]:hidden order-1 cursor-pointer p-1",
                styles.toggle
              )}
              ref={toggle}
              aria-controls={navId}
              aria-expanded={open}
              aria-label="Toggle navigation"
              onClick={() => setOpen(prev => !prev)}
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
                  ? "flex flex-col items-start absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain px-[6%] pt-4 pb-7 shadow-lg"
                  : "hidden min-[961px]:flex",
                styles.nav,
                navSizeStyles[navSize]
              )}
            >
              {navigation.map(([label, href]) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(styles.link, isActive && styles.active)}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                );
              })}
              {navigationEnd}
            </nav>
          </>
        )}
        {children}
        {actions}
      </Container>
    </header>
  );
}

export default Header;
