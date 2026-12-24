import type { CSSProperties } from "react";

export type FontSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export interface FontConfig {
  defaultFontFamily: string;
  defaultHeadingFont: string;
  defaultDescriptionFont: string;
  defaultButtonFont: string;
  defaultBodyFont: string;
  defaultTitleSize: FontSize;
  defaultMobileTitleSize: FontSize;
  defaultHeading1Size: FontSize;
  defaultHeading2Size: FontSize;
  defaultHeading3Size: FontSize;
  defaultHeading4Size: FontSize;
  defaultDescriptionSize: FontSize;
  defaultButtonSize: FontSize;
  defaultTextSize: FontSize;
  defaultCaptionSize: FontSize;
  defaultNavbarTextSize: FontSize;
  defaultNavbarBrandSize: FontSize;
  defaultNavbarButtonSize: FontSize;
}

const baseFont = '"Montserrat Variable", sans-serif';

/** Each size selects the matching --text-* value in globals.css. */
export const fontConfig: FontConfig = {
  defaultFontFamily: baseFont,
  defaultHeadingFont: baseFont,
  defaultDescriptionFont: baseFont,
  defaultButtonFont: baseFont,
  defaultBodyFont: baseFont,
  defaultTitleSize: "2xl",
  defaultMobileTitleSize: "xl",
  defaultHeading1Size: "xl",
  defaultHeading2Size: "lg",
  defaultHeading3Size: "md",
  defaultHeading4Size: "sm",
  defaultDescriptionSize: "md",
  defaultButtonSize: "md",
  defaultTextSize: "sm",
  defaultCaptionSize: "xs",
  defaultNavbarTextSize: "sm",
  defaultNavbarBrandSize: "lg",
  defaultNavbarButtonSize: "sm",
};

export const fontCssVars = {
  "--font-family": fontConfig.defaultFontFamily,
  "--font-sans": fontConfig.defaultFontFamily,
  "--font-heading": fontConfig.defaultHeadingFont,
  "--font-description": fontConfig.defaultDescriptionFont,
  "--font-button": fontConfig.defaultButtonFont,
  "--font-body": fontConfig.defaultBodyFont,
  "--font-size-button": `var(--text-${fontConfig.defaultButtonSize})`,
  "--font-size-title": `var(--text-${fontConfig.defaultTitleSize})`,
  "--font-size-mobile-title": `var(--text-${fontConfig.defaultMobileTitleSize})`,
  "--font-size-h1": `var(--text-${fontConfig.defaultHeading1Size})`,
  "--font-size-h2": `var(--text-${fontConfig.defaultHeading2Size})`,
  "--font-size-h3": `var(--text-${fontConfig.defaultHeading3Size})`,
  "--font-size-h4": `var(--text-${fontConfig.defaultHeading4Size})`,
  "--font-size-description": `var(--text-${fontConfig.defaultDescriptionSize})`,
  "--font-size-text": `var(--text-${fontConfig.defaultTextSize})`,
  "--font-size-caption": `var(--text-${fontConfig.defaultCaptionSize})`,
  "--font-size-navbar-text": `var(--text-${fontConfig.defaultNavbarTextSize})`,
  "--font-size-navbar-brand": `var(--text-${fontConfig.defaultNavbarBrandSize})`,
  "--font-size-navbar-button": `var(--text-${fontConfig.defaultNavbarButtonSize})`,
} as CSSProperties;
