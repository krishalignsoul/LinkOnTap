import { ASSETS } from "@/constants/assets";

export interface DayTimelineStep {
  id: string;
  time: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export const dayTimelineContent = {
  headline: "A day with LinkOnTap.",
  subheadline:
    "From client meetings to everyday introductions, see how LinkOnTap saves time throughout your day.",
  rangeLabel: "9:30 AM — 7:15 PM",
  imageUrl: ASSETS.images.featuresMeeting,
  imageAlt: "Networking and digital business card sharing throughout the day",
  steps: [
    {
      id: "morning-coffee",
      time: "9:30 AM",
      title: "Client Coffee Meeting",
      description:
        "Someone hands you a paper business card. You scan it in seconds, add the label New Client, and jot down a quick note about the project.",
      imageUrl: ASSETS.images.featureSavedCards,
      imageAlt:
        "Client business card saved with quick notes during a coffee meeting",
    },
    {
      id: "afternoon-event",
      time: "2:00 PM",
      title: "Networking Event",
      description:
        "Instead of carrying paper cards, you show your Business Digital Card QR. New contacts scan it, view it in their browser, and save your number in one tap.",
      imageUrl: ASSETS.images.featureQr,
      imageAlt:
        "Scanning a Business Digital Card QR code at a networking event",
    },
    {
      id: "evening-personal",
      time: "7:15 PM",
      title: "Everyday Personal Use",
      description:
        "You meet a local electrician or new neighbour. You share your separate Personal Card link on WhatsApp and bookmark their card so it’s easy to find later.",
      imageUrl: ASSETS.images.featureLinkCopy,
      imageAlt:
        "Sharing a Personal Card link on WhatsApp and bookmarking contacts",
    },
  ] as readonly DayTimelineStep[],
} as const;
