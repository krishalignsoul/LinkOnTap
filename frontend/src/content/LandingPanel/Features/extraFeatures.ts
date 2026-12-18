import { ASSETS } from "@/constants/assets";

export const extraFeatures = {
  heading: "Everything else you’ll love",
  // Photo IDs correspond to https://unsplash.com/photos/{id}
  tiles: [
    {
      label: "Fast Search",
      description: "Find any contact, company, or saved note in milliseconds.",
      src: ASSETS.images.featureSearch,
      icon: "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.4 5.6L22 22",
    },
    {
      label: "Instant QR Code",
      description: "Open your dynamic QR right from the app—even offline.",
      src: ASSETS.images.featureQr,
      icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m-7 0v4m4 0h3m0-7v.1",
    },
    {
      label: "One-Tap Link Copy",
      description: "Copy and paste your personal card link into any chat or bio.",
      src: ASSETS.images.featureLinkCopy,
      icon: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5m2 6a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19",
    },
    {
      label: "Always-Ready Saved Cards",
      description:
        "Access bookmarked cards, tags, and follow-up reminders anytime.",
      src: ASSETS.images.featureSavedCards,
      icon: "M5 3h14v18l-7-5-7 5z",
    },
  ],
} as const;
