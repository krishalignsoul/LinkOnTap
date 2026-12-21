import "@fontsource-variable/montserrat";

export type CrmFontSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface CrmFontConfig {
  defaultFontFamily: string;
  defaultHeadingFont: string;
  defaultDescriptionFont: string;
  defaultButtonFont: string;
  defaultBodyFont: string;
  defaultTitleSize: CrmFontSize;
  defaultDescriptionSize: CrmFontSize;
  defaultButtonSize: CrmFontSize;
  defaultTextSize: CrmFontSize;
}

const baseFont = '"Montserrat Variable", sans-serif';

/**
 * CRM typography defaults (`"xs" | "sm" | "md" | "lg" | "xl"`).
 * Independent from LandingPanel's font settings.
 */
export const crmFontConfig: CrmFontConfig = {
  defaultFontFamily: baseFont,
  defaultHeadingFont: baseFont,
  defaultDescriptionFont: baseFont,
  defaultButtonFont: baseFont,
  defaultBodyFont: baseFont,
  defaultTitleSize: "sm",
  defaultDescriptionSize: "xs",
  defaultButtonSize: "md",
  defaultTextSize: "sm",
};
