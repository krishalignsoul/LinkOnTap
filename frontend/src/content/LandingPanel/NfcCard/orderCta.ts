import { ASSETS } from "@/constants/assets";

export const orderCta = {
  headline: "Ready to make your first impression unforgettable?",
  description: "Every physical card includes a live digital profile and tested NFC + QR technology.",
  action: "Order Your Card",
  href: "#materials",
  galleryLabel: "NFC card photo gallery",
  photos: [
    ASSETS.images.featuresMeeting,
    ASSETS.images.featureSearch,
    ASSETS.images.aboutMission,
    ASSETS.images.featureLinkCopy,
    ASSETS.images.featureSavedCards,
    ASSETS.images.featureQr,
  ],
} as const;
