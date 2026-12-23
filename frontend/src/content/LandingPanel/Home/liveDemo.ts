import { siteConfig } from "@/config/landingpanel/site.config";
import { ROUTES } from "@/constants/routes";

export const liveDemo = {
  badge: "LIVE DEMO",
  brand: "LinkOnTap",
  cardLabel: "NFC",
  headline: "See how it works in 5 seconds.",
  description: "Point your phone camera at the QR code—or open the card in your browser—to see how LinkOnTap opens instantly and auto-fills your details when someone taps",
  preview: "Preview Live Card",
  caption: "Scan with your phone camera",
  cardUrl: siteConfig.cardUrl,
};

export const contact = {
  name: "LinkOnTap Official",
  role: "Support",
  tagline: "Scan paper cards. Share your digital card.",
  email: siteConfig.contact.email,
  website: siteConfig.url,
  save: "Save Contact",
};

export function cardPreviewUrl(origin: string) {
  return liveDemo.cardUrl || origin + ROUTES.contact;
}

export function contactDownload(origin: string) {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${contact.name};;;;`,
    `FN:${contact.name}`,
    "ORG:LinkOnTap",
    `TITLE:${contact.role}`,
    ...(contact.email ? [`EMAIL;TYPE=WORK:${contact.email}`] : []),
    `URL:${contact.website || origin}`,
    "END:VCARD",
    "",
  ].join("\r\n");

  return {
    href: `data:text/vcard;charset=utf-8,${encodeURIComponent(card)}`,
    download: "LinkOnTap.vcf",
  };
}
