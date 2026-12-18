import { Camera, ContactRound } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTelegram, FaWhatsapp } from "react-icons/fa6";

export const sharing = {
  title: "Share your card anywhere. Works on every phone.",
  description: "Send your digital card link or QR code in seconds across your favourite apps—no app download needed for the person receiving it.",
  apps: [
    { alt: "WhatsApp", Icon: FaWhatsapp, description: "Send your card link or QR straight in a chat." },
    { alt: "Instagram", Icon: FaInstagram, description: "Share via DM or add your card link to your bio." },
    { alt: "LinkedIn", Icon: FaLinkedin, description: "Drop your link into messages when connecting with new contacts." },
    { alt: "Facebook", Icon: FaFacebook, description: "Share with clients, groups, or friends in Messenger." },
    { alt: "Telegram", Icon: FaTelegram, description: "Send your digital card quickly in any conversation." },
  ],
  devices: [
    {
      title: "iPhone & Android Contacts",
      Icon: ContactRound,
      description: "One-tap Save Contact opens the receiver’s native Add Contact screen with your details auto-filled.",
    },
    {
      title: "Phone Cameras & Mobile Browsers",
      Icon: Camera,
      description: "Scans with any built-in camera and opens cleanly in Safari or Chrome.",
    },
  ],
};
