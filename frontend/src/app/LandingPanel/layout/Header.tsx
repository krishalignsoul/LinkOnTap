"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, CircleUserRound } from "lucide-react";
import { ButtonLink, type ButtonSize } from "@/components/Button/Button";
import CommonHeader from "@/components/Header/Header";
import { fontConfig, type FontSize } from "@/config/landingpanel/fonts";
import { headerCtaConfig, navigationConfig } from "@/config/landingpanel/navigation.config";
import { headerContent } from "@/content/LandingPanel";
import Brand from "./Brand";

const navbarButtonSizeMap: Record<FontSize, ButtonSize> = {
  xs: "sm",
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  "2xl": "xl",
};

function HeaderMenu({ profile = false }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const links = profile ? headerContent.profileLinks : headerContent.supportLinks;

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div
      ref={menu}
      className="relative"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="flex cursor-pointer items-center gap-1.5 text-navbar-text font-bold"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(value => !value)}
      >
        {profile ? (
          <>
            <CircleUserRound size={26} aria-hidden />
            <span className="min-[961px]:sr-only">{headerContent.profile}</span>
          </>
        ) : headerContent.support}
        <ChevronDown size={16} aria-hidden className={open ? "rotate-180" : ""} />
      </button>
      <div
        id={id}
        hidden={!open}
        className="mt-3 w-52 rounded-2xl bg-white p-2 font-semibold text-navy shadow-lg min-[961px]:absolute min-[961px]:right-0 min-[961px]:z-10"
      >
        {links.map(([label, href]) => href ? (
          <Link
            key={label}
            href={href}
            className="block rounded-xl px-4 py-3 hover:bg-paper focus-visible:bg-paper"
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ) : (
          <button
            key={label}
            type="button"
            disabled
            className="block w-full px-4 py-3 text-left text-navbar-text text-navy/65 last:border-t last:border-navy/15"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Header({ signedIn = false }: { signedIn?: boolean }) {
  const account = signedIn ? <HeaderMenu profile /> : (
    <button type="button" disabled className="text-navbar-button font-bold text-paper/80">
      {headerContent.login}
    </button>
  );

  return (
    <CommonHeader
      brand={<Brand />}
      navigation={navigationConfig}
      navSize="sm"
      className="whitespace-nowrap max-[380px]:[&_.bar]:w-[96%] max-[380px]:[&_.bar]:gap-1 min-[961px]:max-[1100px]:[&_nav]:gap-4"
      navigationEnd={
        <>
          <HeaderMenu />
          <div className="min-[961px]:hidden">{account}</div>
        </>
      }
      actions={
        <div className="flex items-center gap-5 text-navbar-text">
          <div className="max-[961px]:hidden">{account}</div>
          <ButtonLink
            href={headerCtaConfig.href}
            variant={headerCtaConfig.variant}
            size={navbarButtonSizeMap[fontConfig.defaultNavbarButtonSize]}
            className="bg-white text-navy ![font-size:var(--font-size-navbar-button)] hover:bg-sky hover:text-ink max-[1100px]:w-auto max-[760px]:h-10 max-[420px]:px-2 max-[420px]:text-caption"
          >
            {headerCtaConfig.label}
          </ButtonLink>
        </div>
      }
    />
  );
}
