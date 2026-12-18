import "@fontsource-variable/montserrat";

export type FontSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface FontConfig {
  defaultFontFamily: string;
  defaultHeadingFont: string;
  defaultDescriptionFont: string;
  defaultButtonFont: string;
  defaultBodyFont: string;
  defaultTitleSize: FontSize;
  defaultDescriptionSize: FontSize;
  defaultButtonSize: FontSize;
  defaultTextSize: FontSize;
}

const baseFont = '"Montserrat Variable", sans-serif';

/**
 * Global typography defaults (`"xs" | "sm" | "md" | "lg" | "xl"`).
 * Changing a size here scales that entire category across the whole website.
 */
export const fontConfig: FontConfig = {
  defaultFontFamily: baseFont,
  defaultHeadingFont: baseFont,
  defaultDescriptionFont: baseFont,
  defaultButtonFont: baseFont,
  defaultBodyFont: baseFont,
  defaultTitleSize: "sm",
  defaultDescriptionSize: "xs",
  defaultButtonSize: "lg",
  defaultTextSize: "md",
};
