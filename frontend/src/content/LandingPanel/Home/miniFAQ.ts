import { ROUTES } from "@/constants/routes";
import { stores } from "@/content/LandingPanel";

function availability() {
  if (stores.ios && stores.android) return "Yes. LinkOnTap is available on both iOS and Android.";
  if (stores.ios) return "LinkOnTap is currently available on iOS.";
  if (stores.android) return "LinkOnTap is currently available on Android.";
  return "Downloads for iOS and Android are coming soon. You can already view and save a shared card in your mobile browser.";
}

export const miniFAQ = {
  heading: "Before you start",
  prompt: "Have more questions?",
  link: "Visit Support",
  supportUrl: process.env.NEXT_PUBLIC_SUPPORT_URL || ROUTES.contact,
  questions: [
    {
      id: "receive",
      question: "Does the other person need LinkOnTap to view or save my card?",
      answer: "No. Your card opens directly in their mobile browser, and tapping Save Contact auto-fills your details into their phone.",
    },
    {
      id: "profiles",
      question: "Can I keep my work and personal details separate?",
      answer: "Yes. You can create both a Business Card and a Personal Card and choose which one to share.",
    },
    {
      id: "search",
      question: "How easily can I find an old card I scanned?",
      answer: "Very easily. Search by name, filter by your custom labels, check your bookmarks, or search in the notes you saved.",
    },
    {
      id: "platforms",
      question: "Is LinkOnTap available on both iOS and Android?",
      answer: availability(),
    },
  ],
};
