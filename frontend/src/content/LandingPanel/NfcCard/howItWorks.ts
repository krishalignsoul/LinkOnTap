import { ASSETS } from "@/constants/assets";

export const nfcHowItWorks = {
  heading: "How the Card Works",
  steps: [
    {
      title: "Choose & Order",
      description: "Pick PVC, Wooden, Metal, or Platinum and enter your card details at checkout.",
      image: ASSETS.images.featureLinkCopy,
    },
    {
      title: "Instant Digital Card",
      description: "Your digital card goes live immediately while we email your physical card design link.",
      image: ASSETS.images.featureSearch,
    },
    {
      title: "Customise & Approve",
      description: "Select your card colour, add a logo if you like, and approve both front and back.",
      image: ASSETS.images.featuresMeeting,
    },
    {
      title: "Receive & Tap",
      description: "Your card arrives ready to use—just tap any phone or scan the QR to save your contact in one tap.",
      image: ASSETS.images.featureQr,
    },
  ],
};
