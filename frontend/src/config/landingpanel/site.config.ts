import { hero } from "@/content/LandingPanel/Home/hero";
import { ROUTES } from "@/constants/routes";

/**
 * Centralized LinkOnTap site configuration.
 */
export const siteConfig = {
  name: "LinkOnTap",
  title: "LinkOnTap | Digital Business Cards",
  description: hero.description,
  url: process.env.NEXT_PUBLIC_WEBSITE_URL?.trim().replace(/\/+$/, "") || "",
  cardUrl: process.env.NEXT_PUBLIC_CARD_URL,
  aboutUrl: process.env.NEXT_PUBLIC_ABOUT_URL || ROUTES.about,
  supportUrl: process.env.NEXT_PUBLIC_SUPPORT_URL || ROUTES.support,
  blogUrl: process.env.NEXT_PUBLIC_BLOG_URL,
  privacyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL,
  termsUrl: process.env.NEXT_PUBLIC_TERMS_URL,
  cookiesUrl: process.env.NEXT_PUBLIC_COOKIES_URL,
  favicon: "/favicon.ico",
  contact: {
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
  },
  stores: {
    ios: process.env.NEXT_PUBLIC_APP_STORE_URL,
    android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
  },
} as const;

export type SiteConfig = typeof siteConfig;
