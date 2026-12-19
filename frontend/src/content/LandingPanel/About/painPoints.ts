export interface PainPoint {
  title: string;
  phrase: string;
  subtitle: string;
  description: string;
}

export const aboutPainPoints = {
  eyebrow: "Built by people who were tired of",
  items: [
    {
      title: "Lost Cards",
      phrase: "losing paper business cards.",
      subtitle:
        "We’re a team making it effortless to scan, organise, and share contacts—so great connections never get forgotten.",
      description: "We’d get home from an event and find the one card we needed was missing.",
    },
    {
      title: "Manual Typing",
      phrase: "typing in every contact.",
      subtitle:
        "Snap a photo and let smart scanning capture every name, number, and email cleanly—with zero manual entry or typos.",
      description: "One wrong digit was all it took to lose touch with someone.",
    },
    {
      title: "Missing Context",
      phrase: "forgetting how we met.",
      subtitle:
        "Attach custom labels, bookmarks, and quick meeting notes to every contact so you always remember how you met.",
      description: "We’d save a name and number, then forget what we’d promised to send.",
    },
    {
      title: "Running Out",
      phrase: "running out of cards.",
      subtitle:
        "Carry one browser-first digital card and QR code that works on every phone—always ready, never out of stock.",
      description: "We’d hand out our last card just before meeting someone we wanted to stay in touch with.",
    },
  ] as readonly PainPoint[],
} as const;
