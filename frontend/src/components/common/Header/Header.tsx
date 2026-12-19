"use client";

import React, { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Container, { type ContainerSize } from "@/components/common/Container/Container";
import Navbar, {
  type NavItem,
  type NavbarSize,
  type NavbarVariant,
} from "@/components/common/Navbar/Navbar";
import { themeConfig } from "@/config/theme.config";
import { cn } from "@/lib/utils";

export type HeaderVariant = "navy" | "paper" | "ivory" | "white";
export type HeaderSize = "sm" | "md" | "lg";

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: HeaderVariant;
  size?: HeaderSize;
  brand?: React.ReactNode;
  navigation?: readonly NavItem[];
  navSize?: NavbarSize;
  actions?: React.ReactNode;
  containerSize?: ContainerSize;
}

const variantStyles: Record<HeaderVariant, string> = {
  navy: "[--header-bg:var(--color-navy)] bg-navy text-paper [&_.brand]:text-paper",
  paper: "[--header-bg:var(--color-paper)] bg-paper text-ink [&_.brand]:text-navy",
  ivory: "[--header-bg:var(--color-ivory)] bg-ivory text-ink [&_.brand]:text-navy",
  white: "[--header-bg:var(--color-white)] bg-white text-ink [&_.brand]:text-navy",
};

const sizeStyles: Record<HeaderSize, string> = {
  sm: "h-16",
  md: "h-[clamp(72px,5.6vw,94px)] max-[760px]:h-[66px]",
  lg: "h-20",
};

const navbarVariantMap: Record<HeaderVariant, NavbarVariant> = {
  navy: "navy",
  paper: "paper",
  ivory: "ivory",
  white: "white",
};

/** Sticky site header controlled via variant, size, and containerSize props. */
export function Header({
  variant = themeConfig.defaultHeaderVariant,
  size = themeConfig.defaultHeaderSize,
  brand,
  navigation = [],
  navSize = themeConfig.defaultNavbarSize,
  actions,
  containerSize = themeConfig.defaultContainerSize,
  className,
  children,
  ...props
}: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className={cn(
        "sticky top-0 z-5",
        variantStyles[variant],
        className
      )}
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
          "[&_.brand]:max-[960px]:mr-auto",
          sizeStyles[size]
        )}
      >
        {brand}
        {navigation.length > 0 && (
          <Navbar
            items={navigation}
            currentPath={pathname}
            open={open}
            toggleRef={toggle}
            variant={navbarVariantMap[variant]}
            size={navSize}
            onToggle={() => setOpen(prev => !prev)}
            onNavigate={() => setOpen(false)}
          />
        )}
        {children}
        {actions}
      </Container>
    </header>
  );
}

export default Header;
