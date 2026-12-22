import { ROUTES } from "@/constants/routes";
import { featuresPath } from "@/content/LandingPanel";
import { contact } from "./Home/liveDemo";
import { miniFAQ } from "./Home/miniFAQ";

export const download = {
  title: "Download Free App",
  close: "Close download options",
  heading: "A smarter way to share and remember every connection.",
  description: "Scan the QR code or tap below to download LinkOnTap for free.",
  pending: "Free downloads for iOS and Android are coming soon.",
};

export const footer = {
  tagline: "Scan paper cards. Share digital cards. Save in one tap.",
  subscribe: {
    placeholder: "Enter your email",
    button: "Subscribe",
    success: "Thanks for subscribing!",
  },
  groups: [
    {
      heading: "Product",
      links: [
        ["Features", featuresPath],
        ["Use Cases", ROUTES.homeUseCases],
        ["Live Demo", ROUTES.liveDemo],
        ["Download", ROUTES.download],
      ],
    },
    {
      heading: "Company",
      links: [
        ["About Us", process.env.NEXT_PUBLIC_ABOUT_URL || "#about"],
        ["Contact Us", contact.email ? `mailto:${contact.email}` : ROUTES.contact],
        ["Blog", process.env.NEXT_PUBLIC_BLOG_URL],
        ["FAQs", ROUTES.homeSupport],
      ],
    },
    {
      heading: "Support & Legal",
      links: [
        ["Support Centre", miniFAQ.supportUrl],
        ["Privacy Policy", process.env.NEXT_PUBLIC_PRIVACY_URL],
        ["Terms of Service", process.env.NEXT_PUBLIC_TERMS_URL],
        ["Cookie Policy", process.env.NEXT_PUBLIC_COOKIES_URL],
      ],
    },
  ],
  copyright: "© 2026 LinkOnTap",
} as const;
