import { hero } from "@/content/LandingPanel/Home/hero";
import { contact } from "@/content/LandingPanel/Home/liveDemo";

/**
 * Centralized LinkOnTap site configuration.
 */
export const siteConfig = {
  name: "LinkOnTap",
  title: "LinkOnTap | Digital Business Cards",
  description: hero.description,
  url: contact.website || "https://linkontap.com",
  favicon: "/favicon.ico",
  contact: {
    email: contact.email,
  },
  stores: {
    ios: process.env.NEXT_PUBLIC_APP_STORE_URL,
    android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
  },
} as const;

export type SiteConfig = typeof siteConfig;
