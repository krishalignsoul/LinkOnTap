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

export const aboutOriginStory = {
  headline: "How LinkOnTap started",
  paragraphs: [
    "After countless meetings and networking events, we noticed the same problem every time. We’d come home with pockets full of paper business cards we never typed into our phones, and digital card apps forced the other person to download an app just to view a number.",
    "We built LinkOnTap to fix both sides—a fast scanner with labels and notes for the cards you receive, and a browser-first digital card anyone can save in one tap.",
  ],
} as const;

export const aboutFounders = {
  headline: "Meet the people behind LinkOnTap",
  label: "Founders",
  description: "A focused team passionate about clean design and practical everyday tools.",
  contactPrompt: "Want to collaborate or say hello?",
  contactLabel: "Contact Us",
  // Replace these examples with confirmed names, portraits and bios before publishing.
  sampleNotice: "Sample profiles and photos",
  members: [
    {
      name: "Amara Okonkwo",
      role: "Co-founder & CEO",
      image: "/LandingPanel/images/founder-sample-1.jpg",
      bio: "Amara works on digital cards so anyone you meet can save your number without downloading an app.",
    },
    {
      name: "Jonas Widmark",
      role: "Co-founder & CTO",
      image: "/LandingPanel/images/founder-sample-2.jpg",
      bio: "Jonas builds the card scanner so you can spend less time typing and more time following up.",
    },
  ],
} as const;
