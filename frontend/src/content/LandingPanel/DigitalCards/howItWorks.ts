import { ASSETS } from "@/constants/assets";

export const digitalCardsHowItWorks = {
  heading: "How Digital Cards Work",
  steps: [
    {
      title: "Create in 30 Seconds",
      description: "Download LinkOnTap and fill in your Personal or Business card details.",
      image: ASSETS.images.featureSearch,
    },
    {
      title: "Share via QR or Link",
      description: "Show your QR code in person or send your link in any chat or email.",
      image: ASSETS.images.featureQr,
    },
    {
      title: "Save in One Tap",
      description: "Your card opens in their browser—tapping Save Contact auto-fills your name and number straight into their phone.",
      image: ASSETS.images.featureSavedCards,
    },
  ],
} as const;
