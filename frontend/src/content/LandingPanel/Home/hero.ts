export const hero = {
  headline: ["Scan paper cards.", "Share your digital card.", "Save contacts in one tap."],
  description: "Keep every business and personal card organised with labels and notes—and share your own digital card via QR code or link. No app needed for the other person.",
  steps: [
    {
      start: 0,
      title: "Card Scanner",
      headline: ["Scan any card.", "Capture every detail.", "Connect instantly."],
      description: "Scan a business card or QR code and turn it into a digital contact in seconds. No manual typing required.",
    },
    {
      start: 221 / 60,
      title: "Contact Auto-Fill",
      headline: ["No more typing.", "Just accurate details.", "Ready to save."],
      description: "Automatically capture names, phone numbers, email addresses and websites. Keep all your contacts organised in one place.",
    },
    {
      start: 7391 / 600,
      title: "NFC Sharing",
      headline: ["One simple tap.", "Share your identity.", "Make connections."],
      description: "Share your digital business card with a single NFC tap. Let others access your contact details without downloading an app.",
    },
  ],
  primary: "Order Card",
  secondary: "Download App",
};

export const demo = {
  name: "Maya Patel",
  role: "Creative Director",
  company: "Forma Studio",
  email: "maya@example.com",
  labels: ["Design", "Partner"],
  note: "Met at Design Week",
};

export const vCard = [
  "BEGIN:VCARD", "VERSION:3.0", "N:Patel;Maya;;;",
  `FN:${demo.name}`, `ORG:${demo.company}`, `TITLE:${demo.role}`,
  `EMAIL:${demo.email}`, "END:VCARD", "",
].join("\r\n");

export const personalCard = [
  "BEGIN:VCARD", "VERSION:3.0", "N:Patel;Maya;;;",
  `FN:${demo.name}`, `EMAIL:${demo.email}`, "END:VCARD", "",
].join("\r\n");
