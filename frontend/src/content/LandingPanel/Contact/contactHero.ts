import { siteConfig } from "@/config/landingpanel/site.config";

export const contactHeroContent = {
  eyebrow: "Contact Us",
  headline: "Get in touch with the LinkOnTap team.",
  displayTitleTop: "LET’S",
  displayTitleBottom: "CONNECT",
  subheadline:
    "Have a question, feedback, or a partnership idea? Drop us a message and we’ll get back to you promptly.",
  details: {
    email: siteConfig.contact.email,
    emailLabel: "Email",
    copyLabel: "Copy email",
    copiedLabel: "Copied",
    responseLabel: "Response Time",
    responseTime: "We typically reply within 1 working day.",
    hoursLabel: "Hours",
    hours: "Monday – Friday, 9:00 AM – 6:00 PM",
    companyLabel: "Company",
    companyInfo: "LinkOnTap Ltd — Registered in England and Wales",
    followLabel: "Follow Us",
  },
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com" },
    { name: "Instagram", href: "https://www.instagram.com" },
    { name: "X", href: "https://x.com" },
  ],
  form: {
    heading: "Personal Details",
    nameLabel: "Full Name",
    namePlaceholder: "Your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    topicLabel: "Topic",
    topics: [
      "General Enquiry",
      "App Support",
      "Feedback & Feature Ideas",
      "Business & Partnerships",
    ],
    messageLabel: "Message",
    messagePlaceholder: "Tell us how we can help...",
    privacyPrefix: "We’ll only use your details to respond to your enquiry, in line with our",
    privacyUrl: siteConfig.privacyUrl,
    privacyLinkLabel: "Privacy Policy",
    submitLabel: "Send Message",
    confirmationTitle: "Message sent",
    confirmationMessage:
      "Thanks for getting in touch! We’ve received your message and will reply within 1 working day.",
    resetLabel: "Send another message",
  },
} as const;
