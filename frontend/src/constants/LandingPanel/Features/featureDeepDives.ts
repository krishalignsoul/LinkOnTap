export const meetingNote = "Met at Manchester Tech Meetup – send proposal Friday.";

export const deepDives = [
  {
    id: "card-scanner",
    label: "Card Scanner",
    title: "Smart Card Scanner",
    description: "Capture details from physical business and personal cards cleanly without manual typing.",
    tips: [
      ["Scan", "Point your camera at the card and fit all four corners inside the frame."],
      ["Review", "Check the name, company and email against the paper card before saving."],
    ],
  },
  {
    id: "labels-notes",
    label: "Labels & Notes",
    title: "Bookmarks, Labels & Notes",
    description: `Favourite key contacts, organise them into custom categories, and attach short notes like “${meetingNote}”`,
    tips: [
      ["Organise", "Bookmark people you contact often and group them by event, role or project."],
      ["Find", "Filter by label or search your notes for a detail you remember, like Manchester."],
    ],
  },
  {
    id: "digital-cards",
    label: "Digital Cards",
    title: "Personal & Business Card Builder",
    description: "Design clean digital cards for work and everyday life, each with its own QR code and shareable link.",
    tips: [
      ["Create", "Add your role and company to your business card and keep them off your personal one."],
      ["Share", "Choose the card you want to share, then show its QR code or send its link."],
    ],
  },
  {
    id: "one-tap-save",
    label: "One-Tap Save",
    title: "Browser-Based Receive & Auto-Fill Save",
    description: "Anyone can view your card in Safari or Chrome and tap Save Contact to pre-fill their phone’s Add Contact screen instantly.",
    tips: [
      ["Open", "The recipient scans your QR code or follows your link. No app download is needed."],
      ["Save", "They can review the pre-filled details and confirm the new contact on their phone."],
    ],
  },
] as const;
