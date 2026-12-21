import type { CSSProperties } from "react";
import { fontConfig, type FontSize } from "@/config/landingpanel/fonts";

const sizeScale: Record<FontSize, number> = {
  xs: 0.85,
  sm: 0.92,
  md: 1,
  lg: 1.12,
  xl: 1.25,
};

function scale(baseValue: string, size: FontSize): string {
  const factor = sizeScale[size];
  return factor === 1 ? baseValue : `calc(${baseValue} * ${factor})`;
}

/** Maps `fontConfig` presets to CSS custom properties for `app/layout.tsx`. */
export const fontCssVars: CSSProperties = {
  "--font-family": fontConfig.defaultFontFamily,
  "--font-sans": fontConfig.defaultFontFamily,
  "--font-heading": fontConfig.defaultHeadingFont,
  "--font-description": fontConfig.defaultDescriptionFont,
  "--font-button": fontConfig.defaultButtonFont,
  "--font-body": fontConfig.defaultBodyFont,

  // Buttons
  "--font-size-button-sm": scale("0.75rem", fontConfig.defaultButtonSize),
  "--font-size-button-md": scale("0.875rem", fontConfig.defaultButtonSize),
  "--font-size-button-lg": scale("1rem", fontConfig.defaultButtonSize),
  "--font-size-button-xl": scale("1rem", fontConfig.defaultButtonSize),

  // All Titles (Hero, Sections, Subpages, Cards, Modals, Brand)
  "--font-size-title-hero": scale("min(3.7vw, 8dvh, 74px)", fontConfig.defaultTitleSize),
  "--font-size-title-hero-fallback": scale("min(4.05vw, 82px)", fontConfig.defaultTitleSize),
  "--font-size-title-hero-mobile": scale("clamp(25px, 8.2vw, 46px)", fontConfig.defaultTitleSize),
  "--font-size-title-page-hero": scale("clamp(38px, 4.3vw, 72px)", fontConfig.defaultTitleSize),
  "--font-size-title-page-hero-mobile": scale("clamp(32px, 8.5vw, 52px)", fontConfig.defaultTitleSize),
  "--font-size-title-subpage-hero": scale("clamp(36px, 5vw, 72px)", fontConfig.defaultTitleSize),
  "--font-size-title-section": scale("clamp(36px, 4vw, 64px)", fontConfig.defaultTitleSize),
  "--font-size-title-section-compact": scale("clamp(30px, 3.2vw, 46px)", fontConfig.defaultTitleSize),
  "--font-size-title-comparison": scale("clamp(24px, 3vw, 44px)", fontConfig.defaultTitleSize),
  "--font-size-title-how": scale("clamp(34px, 4.2vw, 60px)", fontConfig.defaultTitleSize),
  "--font-size-title-gallery": scale("clamp(32px, 3.65vw, 64px)", fontConfig.defaultTitleSize),
  "--font-size-title-testimonials": scale("clamp(36px, 4vw, 64px)", fontConfig.defaultTitleSize),
  "--font-size-title-faq": scale("clamp(32px, 3.8vw, 52px)", fontConfig.defaultTitleSize),
  "--font-size-title-download": scale("clamp(30px, 3vw, 44px)", fontConfig.defaultTitleSize),
  "--font-size-title-extra-features": scale("clamp(34px, 3.65vw, 52px)", fontConfig.defaultTitleSize),
  "--font-size-title-modal": scale("30px", fontConfig.defaultTitleSize),
  "--font-size-title-brand": scale("28px", fontConfig.defaultTitleSize),
  "--font-size-title-brand-mobile": scale("22px", fontConfig.defaultTitleSize),
  "--font-size-title-card": scale("clamp(18px, 1.45vw, 23px)", fontConfig.defaultTitleSize),
  "--font-size-title-subsection": scale("clamp(22px, 2vw, 30px)", fontConfig.defaultTitleSize),
  "--font-size-title-how-step": scale("clamp(22px, 1.9vw, 24px)", fontConfig.defaultTitleSize),
  "--font-size-title-how-static": scale("20px", fontConfig.defaultTitleSize),
  "--font-size-title-faq-question": scale("clamp(18px, 1.8vw, 22px)", fontConfig.defaultTitleSize),
  "--font-size-title-pill": scale("15px", fontConfig.defaultTitleSize),

  // All Descriptions
  "--font-size-desc-hero": scale("clamp(17px, min(1.35vw, 3dvh), 24px)", fontConfig.defaultDescriptionSize),
  "--font-size-desc-hero-mobile": scale("clamp(12.5px, 3.45vw, 17px)", fontConfig.defaultDescriptionSize),
  "--font-size-desc-section": scale("clamp(17px, 1.35vw, 24px)", fontConfig.defaultDescriptionSize),
  "--font-size-desc-lead": scale("clamp(16px, 1.2vw, 18px)", fontConfig.defaultDescriptionSize),
  "--font-size-desc-card": scale("clamp(13px, 0.98vw, 14.5px)", fontConfig.defaultDescriptionSize),
  "--font-size-desc-step": scale("15px", fontConfig.defaultDescriptionSize),
  "--font-size-desc-faq": scale("16px", fontConfig.defaultDescriptionSize),
  "--font-size-desc-detail": scale("15px", fontConfig.defaultDescriptionSize),
  "--font-size-desc-download": scale("16px", fontConfig.defaultDescriptionSize),
  "--font-size-desc-caption": scale("14px", fontConfig.defaultDescriptionSize),

  // All Other Text & Data (Body, Nav, Footer, Lists, Quotes, Tags)
  "--text-xs": scale("0.75rem", fontConfig.defaultTextSize),
  "--text-sm": scale("0.875rem", fontConfig.defaultTextSize),
  "--text-base": scale("1rem", fontConfig.defaultTextSize),
  "--text-lg": scale("1.125rem", fontConfig.defaultTextSize),
  "--text-xl": scale("1.25rem", fontConfig.defaultTextSize),
  "--font-size-text-list": scale("clamp(14px, 1.15vw, 16px)", fontConfig.defaultTextSize),
  "--font-size-text-quote": scale("clamp(20px, min(2.35vw, 3.4svh), 36px)", fontConfig.defaultTextSize),
  "--font-size-text-caption-lg": scale("clamp(14px, 1.15vw, 17px)", fontConfig.defaultTextSize),
  "--font-size-text-caption": scale("14px", fontConfig.defaultTextSize),
  "--font-size-text-pill": scale("clamp(13px, 1vw, 16px)", fontConfig.defaultTextSize),
  "--font-size-text-tag": scale("13px", fontConfig.defaultTextSize),
  "--font-size-text-micro": scale("12px", fontConfig.defaultTextSize),
  "--font-size-text-nav": scale("15px", fontConfig.defaultTextSize),
  "--font-size-text-footer": scale("14px", fontConfig.defaultTextSize),
  "--font-size-text-footer-tagline": scale("15px", fontConfig.defaultTextSize),
  "--font-size-text-footer-bottom": scale("13px", fontConfig.defaultTextSize),
} as CSSProperties;
