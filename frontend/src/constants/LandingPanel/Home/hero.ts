export const hero = {
  headline: ["Scan paper cards.", "Share your digital card.", "Save contacts in one tap."],
  description: "Keep every business and personal card organised with labels and notes—and share your own digital card via QR code or link. No app needed for the other person.",
  primary: "Download Free",
  secondary: "Try Live Demo",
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
