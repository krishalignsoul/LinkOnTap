"use client";

import { Pencil } from "lucide-react";
import Table, { type TableColumn } from "@/components/common/Table/Table";
import CrmShell from "@/components/crm/layout/CrmShell";
import { features } from "@/content/LandingPanel/Home/coreFeatures";
import { hero } from "@/content/LandingPanel/Home/hero";
import { howItWorks } from "@/content/LandingPanel/Home/howItWorks";
import { liveDemo } from "@/content/LandingPanel/Home/liveDemo";
import { miniFAQ } from "@/content/LandingPanel/Home/miniFAQ";
import { problemSolution } from "@/content/LandingPanel/Home/problemSolution";
import { benefits } from "@/content/LandingPanel/Home/quickValueStrip";
import { gallery } from "@/content/LandingPanel/Home/screenGallery";
import { testimonials } from "@/content/LandingPanel/Home/testimonials";

interface HomeSectionRow {
  id: string;
  order: number;
  section: string;
  headline: string;
}

const sections: readonly HomeSectionRow[] = [
  { id: "hero", order: 1, section: "Hero Section", headline: hero.headline.join(" ") },
  { id: "quick-value", order: 2, section: "Quick Value Strip", headline: benefits.map((b) => b.label).join(" · ") },
  { id: "live-demo", order: 3, section: "Live Demo", headline: liveDemo.headline },
  { id: "problem-solution", order: 4, section: "Problem & Solution", headline: problemSolution.headline.join(" ") },
  { id: "core-features", order: 5, section: "Core Features", headline: features.heading },
  { id: "how-it-works", order: 6, section: "How It Works", headline: howItWorks.title },
  { id: "screen-gallery", order: 7, section: "Screen Gallery", headline: gallery.title },
  { id: "testimonials", order: 8, section: "Testimonials", headline: testimonials.headline },
  { id: "mini-faq", order: 9, section: "Mini FAQ", headline: miniFAQ.heading },
];

const sectionColumns: readonly TableColumn<HomeSectionRow>[] = [
  {
    key: "order",
    header: "#",
    className: "w-14 text-ink/60 tabular-nums",
    render: (row) => row.order,
  },
  {
    key: "section",
    header: "Section Name",
    render: (row) => (
      <span className="font-semibold text-navy">{row.section}</span>
    ),
  },
  {
    key: "headline",
    header: "Heading",
    render: (row) => <span className="text-ink/85">{row.headline}</span>,
  },
  {
    key: "action",
    header: "Action",
    align: "right",
    className: "w-28",
    render: (row) => (
      <button
        type="button"
        aria-label={`Edit ${row.section}`}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
      >
        <Pencil size={13} aria-hidden="true" />
        Edit
      </button>
    ),
  },
];

export default function Home() {
  return (
    <CrmShell
      title="Home"
    >
      <Table
        title="Home Page Sections"
        subtitle="Pulled directly from src/content/LandingPanel/Home/"
        columns={sectionColumns}
        data={sections}
        rowKey={(row) => row.id}
        minWidthClass="min-w-[600px]"
      />
    </CrmShell>
  );
}
