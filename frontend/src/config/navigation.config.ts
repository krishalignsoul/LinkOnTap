import { navigation } from "@/content/LandingPanel";
import { footer } from "@/content/LandingPanel/footer";

/**
 * Main header navigation items.
 */
export const navigationConfig = navigation;

/**
 * Header CTA button configuration.
 */
export const headerCtaConfig = {
  label: "Download App",
  variant: "secondary",
  size: "sm",
} as const;

/**
 * Footer grouped navigation columns.
 */
export const footerNavigationConfig = footer.groups;
