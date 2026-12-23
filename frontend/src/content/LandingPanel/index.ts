import { siteConfig } from "@/config/landingpanel/site.config";
import { ROUTES } from "@/constants/routes";

export const featuresPath = ROUTES.features;

export const navigation = [
  ["NFC Cards", ROUTES.nfcCard],
  ["Digital Cards", ROUTES.digitalCards],
  ["Card Scanner", ROUTES.cardScanner],
  ["About", siteConfig.aboutUrl],
] as const;

export const headerContent = {
  order: "Order NFC Card",
  support: "Support",
  supportLinks: [
    ["Help & FAQs", siteConfig.supportUrl],
    ["Contact Us", ROUTES.contact],
  ],
  login: "Log In",
  profile: "Profile",
  profileLinks: [
    ["My Digital Card", null],
    ["My Orders", null],
    ["My Account", null],
    ["Log Out", null],
  ],
} as const;

export const stores = siteConfig.stores;
