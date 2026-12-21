export type SupportCategory =
  | "All"
  | "Card Scanning"
  | "Digital Cards & QR"
  | "Organising"
  | "Privacy & Data";

export interface QuickHelpTopic {
  id: string;
  title: string;
  lastUpdated: string;
  category: SupportCategory;
}

export const supportHeroContent = {
  eyebrow: "Support Centre",
  headline: "How can we help?",
  subtitle:
    "Find quick answers on scanning paper cards, sharing your digital QR card, and keeping your contacts organised.",
  searchPlaceholder: "Search FAQs, card scanning, or sharing help...",
  searchButtonLabel: "Search",
  clearButtonLabel: "Clear search",
  quickHelpHeading: "Quick Help Topics",
  quickHelpTopics: [
    {
      id: "getting-started",
      title: "Getting Started",
      lastUpdated: "Setup & overview",
      category: "All",
    },
    {
      id: "scanning-organising",
      title: "Scanning & Organising Cards",
      lastUpdated: "Scanner, labels & notes",
      category: "Card Scanning",
    },
    {
      id: "creating-sharing",
      title: "Creating & Sharing Digital Cards",
      lastUpdated: "QR codes & 2-in-1 profiles",
      category: "Digital Cards & QR",
    },
    {
      id: "account-privacy",
      title: "Account & Privacy",
      lastUpdated: "Your data & security",
      category: "Privacy & Data",
    },
  ] as readonly QuickHelpTopic[],
  categories: [
    "All",
    "Card Scanning",
    "Digital Cards & QR",
    "Organising",
    "Privacy & Data",
  ] as readonly SupportCategory[],
} as const;
