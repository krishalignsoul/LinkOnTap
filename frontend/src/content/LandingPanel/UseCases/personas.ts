export type PersonaId =
  | "business-owners"
  | "sales-events"
  | "freelancers"
  | "personal-use";

export interface PersonaItem {
  id: PersonaId;
  filterLabel: string;
  title: string;
  description: string;
  ctaLabel: string;
  tabBarStyle: string;
  visual: {
    highlightTitle: string;
    highlightSubtitle: string;
    noteText: string;
    tags: readonly string[];
    actionPill: string;
    tiles: readonly string[];
  };
}

export const personaBreakdownsSection = {
  title: "Persona Breakdowns",
} as const;

export const personaBreakdowns: readonly PersonaItem[] = [
  {
    id: "business-owners",
    filterLabel: "Business Owners",
    title: "Small Business Owners & Founders",
    description:
      "Share your company card via QR in client meetings, scan supplier cards on the spot, and add quick notes so follow-ups never slip through the cracks.",
    ctaLabel: "Get started →",
    tabBarStyle: "bg-[var(--color-navy)]",
    visual: {
      highlightTitle: "Supplier Meet · Q3 Catalog",
      highlightSubtitle: "Scanned via Camera OCR",
      noteText:
        "Met at client briefing. Send pricing sheet & wholesale terms on Friday.",
      tags: ["Supplier", "Client Meeting"],
      actionPill: "Note & Card Saved",
      tiles: ["QR", "OCR", "Notes", "Save", "Tags", "Sync"],
    },
  },
  {
    id: "sales-events",
    filterLabel: "Sales & Events",
    title: "Sales & Networking Events",
    description:
      "Attending a conference or trade show? Scan dozens of cards in minutes, tag them with the event label, and find warm leads the next morning.",
    ctaLabel: "Get started →",
    tabBarStyle: "bg-[var(--color-sky)]",
    visual: {
      highlightTitle: "Trade Show Batch Scan",
      highlightSubtitle: "28 cards captured in 4 mins",
      noteText:
        "Approves Q3 budget. Wants a 15-minute product demo next Tuesday morning.",
      tags: ["London Expo", "Warm Lead"],
      actionPill: "Tagged with Event",
      tiles: ["Batch", "Event", "Warm", "Filter", "Note", "Follow"],
    },
  },
  {
    id: "freelancers",
    filterLabel: "Freelancers",
    title: "Freelancers & Consultants",
    description:
      "Share your contact details, website, and LinkedIn through one clean link—so prospective clients save your number in a single tap.",
    ctaLabel: "Get started →",
    tabBarStyle:
      "bg-[color-mix(in_srgb,var(--color-navy)_72%,var(--color-sky))]",
    visual: {
      highlightTitle: "linkontap.me/jordan-studio",
      highlightSubtitle: "Portfolio · Website · LinkedIn",
      noteText:
        "One link with phone, email, studio site, and LinkedIn—saved straight to contacts.",
      tags: ["1-Tap Save", "Clean Link"],
      actionPill: "Save Contact in 1 Tap",
      tiles: ["Web", "In", "Tel", "Mail", "Bio", "QR"],
    },
  },
  {
    id: "personal-use",
    filterLabel: "Personal Use",
    title: "Everyday Personal Life",
    description:
      "Keep local tradespeople, doctors, neighbours, and new friends neatly organised with bookmarks and notes—and share a separate Personal Card without mixing in work details.",
    ctaLabel: "Get started →",
    tabBarStyle:
      "bg-[color-mix(in_srgb,var(--color-sky)_65%,var(--color-paper))]",
    visual: {
      highlightTitle: "Personal Card Active",
      highlightSubtitle: "Work details kept separate",
      noteText:
        "Dr. Patel (Clinic), Sam Next Door, and Alex (Electrician) bookmarked & searchable.",
      tags: ["Personal Card", "Bookmarks"],
      actionPill: "Bookmarked & Private",
      tiles: ["Doctor", "Home", "Friend", "Pin", "Note", "Card"],
    },
  },
] as const;
