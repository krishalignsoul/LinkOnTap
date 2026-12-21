"use client";

import { useState } from "react";
import {
  Contact,
  NotebookPen,
  QrCode,
  ScanLine,
  Share2,
  ShieldCheck,
  Smartphone,
  Tags,
  Zap,
} from "lucide-react";
import CommunityOrbit, {
  type OrbitItem,
  type OrbitTag,
} from "@/components/common/BuildersCommunityHero/BuildersCommunityHero";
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

const principleIcons = [
  <Zap key="zap" size={16} />,
  <Tags key="tags" size={16} />,
  <ShieldCheck key="shield" size={16} />,
  <Smartphone key="smartphone" size={16} />,
];

export default function OriginStory() {
  const [activeIndex, setActiveIndex] = useState(0);

  const tags: OrbitTag[] = aboutOriginStory.principles.map((principle, index) => ({
    icon: principleIcons[index],
    label: principle.title,
    onClick: () => setActiveIndex(index),
  }));

  const activePrinciple = aboutOriginStory.principles[activeIndex];

  return (
    <CommunityOrbit
      items={items}
      stats={[...aboutOriginStory.stats]}
      headline={aboutOriginStory.headline}
      tags={tags}
    >
      <p
        aria-live="polite"
        className="mx-auto mt-4 min-h-[3em] max-w-[56ch] text-balance text-center !text-[max(0.95rem,var(--font-size-desc-lead))] !leading-relaxed text-ink"
      >
        {activePrinciple.description}
      </p>
    </CommunityOrbit>
  );
}
