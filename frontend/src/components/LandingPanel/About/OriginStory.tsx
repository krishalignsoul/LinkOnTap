import { Contact, NotebookPen, QrCode, ScanLine, Share2, Tags } from "lucide-react";
import CommunityOrbit, { type OrbitItem } from "@/components/ui/builders-community-hero";
import { aboutOriginStory } from "@/content/LandingPanel/About/originStory";

const items: OrbitItem[] = [
  { kind: "card", ring: "outer", angle: 154, emoji: <Contact />, desktopOnly: true },
  { kind: "pill", ring: "outer", angle: 139, icon: <Tags size={16} />, label: "Networking", desktopOnly: true },
  { kind: "avatar", ring: "outer", angle: 114, src: "/LandingPanel/images/origin-contact-1.jpg", color: "var(--color-sky)", size: 58 },
  { kind: "status", ring: "outer", angle: 90, label: "Contact saved" },
  { kind: "avatar", ring: "outer", angle: 66, src: "/LandingPanel/images/origin-contact-2.jpg", color: "var(--color-sky)", size: 58 },
  { kind: "pill", ring: "outer", angle: 41, icon: <NotebookPen size={16} />, label: "Follow up", desktopOnly: true },
  { kind: "card", ring: "outer", angle: 26, emoji: <Share2 />, desktopOnly: true },
  { kind: "card", ring: "inner", angle: 121, emoji: <ScanLine /> },
  { kind: "avatar", ring: "inner", angle: 90, src: "/LandingPanel/images/origin-contact-3.jpg", color: "var(--color-sky)", size: 44 },
  { kind: "card", ring: "inner", angle: 59, emoji: <QrCode /> },
];

export default function OriginStory() {
  return (
    <CommunityOrbit items={items} headline={aboutOriginStory.headline}>
      <div className="mx-auto mt-6 max-w-[68ch] space-y-5 text-pretty text-left sm:text-center">
        {aboutOriginStory.paragraphs.map((paragraph) => (
          <p key={paragraph} className="!text-[max(1rem,var(--font-size-desc-section))] !leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </CommunityOrbit>
  );
}
