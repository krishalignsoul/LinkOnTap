export interface PainPoint {
  title: string;
  phrase: string;
  description: string;
}

export const aboutPainPoints = {
  eyebrow: "Built by people who were tired of",
  subtitle:
    "We’re a team making it effortless to scan, organise, and share contacts—so great connections never get forgotten.",
  items: [
    {
      title: "Lost Cards",
      phrase: "losing paper business cards.",
      description: "We’d get home from an event and find the one card we needed was missing.",
    },
    {
      title: "Manual Typing",
      phrase: "typing in every contact.",
      description: "One wrong digit was all it took to lose touch with someone.",
    },
    {
      title: "Missing Context",
      phrase: "forgetting how we met.",
      description: "We’d save a name and number, then forget what we’d promised to send.",
    },
    {
      title: "Running Out",
      phrase: "running out of cards.",
      description: "We’d hand out our last card just before meeting someone we wanted to stay in touch with.",
    },
  ] as readonly PainPoint[],
} as const;

export const aboutMissionVision = {
  mission: {
    eyebrow: "OUR",
    title: "MISSION",
    description:
      "To make exchanging and remembering contacts effortless—whether someone hands you a traditional paper card or scans your digital QR code.",
  },
  vision: {
    eyebrow: "OUR",
    title: "VISION",
    description:
      "A world where every introduction takes one tap to save, stays neatly organised with real context, and never ends up forgotten at the bottom of a bag.",
  },
} as const;
