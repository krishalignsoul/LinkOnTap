import { ASSETS } from "@/constants/assets";

export const cardScannerHowItWorks = {
  heading: "How Card Scanning Works",
  steps: [
    {
      title: "Point & Scan",
      description: "Aim your camera at any business or personal card to capture the details.",
      image: ASSETS.images.featureLinkCopy,
    },
    {
      title: "Bookmark, Label & Note",
      description: "Add a custom label, star favourites, and write a quick note while it’s fresh in your mind.",
      image: ASSETS.images.featuresMeeting,
    },
    {
      title: "Access Anytime",
      description: "Search by name, label, bookmark, or note to pull up the right contact in seconds.",
      image: ASSETS.images.featureSearch,
    },
  ],
} as const;
