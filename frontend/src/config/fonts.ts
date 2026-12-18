import "@fontsource-variable/montserrat";

export type FontSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface FontConfig {
  defaultFontFamily: string;
  defaultHeadingFont: string;
  defaultBodyFont: string;
  defaultHeroTitleSize: FontSize;
  defaultTitleSize: FontSize;
  defaultCardTitleSize: FontSize;
  defaultDescriptionSize: FontSize;
  defaultTextSize: FontSize;
  defaultNavTextSize: FontSize;
  defaultFooterTextSize: FontSize;
}

/**
 * Global typography defaults (`"xs" | "sm" | "md" | "lg" | "xl"`).
 * `"md"` preserves the default scale across headings, descriptions, and text.
 */
export const fontConfig: FontConfig = {
  defaultFontFamily: '"Montserrat Variable", sans-serif',
  defaultHeadingFont: '"Montserrat Variable", sans-serif',
  defaultBodyFont: '"Montserrat Variable", sans-serif',
  defaultHeroTitleSize: "md",
  defaultTitleSize: "md",
  defaultCardTitleSize: "md",
  defaultDescriptionSize: "md",
  defaultTextSize: "md",
  defaultNavTextSize: "md",
  defaultFooterTextSize: "md",
};
