export interface DayTimelineStep {
  id: string;
  time: string;
  title: string;
  description: string;
  badge: string;
  previewLabel: string;
  previewMeta: string;
}

export const dayTimelineContent = {
  headline: "A day with LinkOnTap.",
  subheadline:
    "From client meetings to everyday introductions, see how LinkOnTap saves time throughout your day.",
  rangeLabel: "9:30 AM — 7:15 PM",
  steps: [
    {
      id: "morning-coffee",
      time: "9:30 AM",
      title: "Client Coffee Meeting",
      description:
        "Someone hands you a paper business card. You scan it in seconds, add the label New Client, and jot down a quick note about the project.",
      badge: "New Client",
      previewLabel: "Card Scanned & Tagged",
      previewMeta: "Note added: Project kickoff next week",
    },
    {
      id: "afternoon-event",
      time: "2:00 PM",
      title: "Networking Event",
      description:
        "Instead of carrying paper cards, you show your Business Digital Card QR. New contacts scan it, view it in their browser, and save your number in one tap.",
      badge: "Business Card QR",
      previewLabel: "1-Tap Browser Save",
      previewMeta: "Instant QR scan · No app required",
    },
    {
      id: "evening-personal",
      time: "7:15 PM",
      title: "Everyday Personal Use",
      description:
        "You meet a local electrician or new neighbour. You share your separate Personal Card link on WhatsApp and bookmark their card so it’s easy to find later.",
      badge: "Personal Card",
      previewLabel: "Shared on WhatsApp",
      previewMeta: "Bookmarked neatly away from work contacts",
    },
  ] as readonly DayTimelineStep[],
} as const;
