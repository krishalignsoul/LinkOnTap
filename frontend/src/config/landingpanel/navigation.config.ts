import { ROUTES } from "@/constants/routes";
import { headerContent, navigation } from "@/content/LandingPanel";
import { footer } from "@/content/LandingPanel/footer";

/**
 * Main header navigation items.
 */
export const navigationConfig = navigation;

/**
 * Header CTA button configuration.
 */
export const headerCtaConfig = {
  label: headerContent.order,
  href: `${ROUTES.nfcCard}#materials`,
  variant: "primary",
  size: "sm",
} as const;

/**
 * Footer grouped navigation columns.
 */
export const footerNavigationConfig = footer.groups;
