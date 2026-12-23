import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import CrmShell from "@/app/crm/layout/CrmShell";
import Card from "@/components/Card/Card";
import HeroForm from "@/app/crm/home/HeroSection/HeroForm";
import QuickValueTable from "@/app/crm/home/QuickValueStrip/QuickValueTable";
import LiveDemoForm from "@/app/crm/home/LiveDemo/LiveDemoForm";
import ProblemSolutionForm from "@/app/crm/home/ProblemSolution/ProblemSolutionForm";
import CoreFeaturesTable from "@/app/crm/home/CoreFeatures/CoreFeaturesTable";
import HowItWorksTable from "@/app/crm/home/HowItWorks/HowItWorksTable";

type Section = {
  title: string;
  content?: ReactNode;
  card?: boolean;
};

const sections = new Map<string, Section>([
  ["hero", { title: "Hero Section", content: <HeroForm />, card: true }],
  ["quick-value", { title: "Quick Value Strip", content: <QuickValueTable /> }],
  ["live-demo", { title: "Live Demo", content: <LiveDemoForm />, card: true }],
  ["problem-solution", { title: "Problem & Solution", content: <ProblemSolutionForm />, card: true }],
  ["core-features", { title: "Core Features", content: <CoreFeaturesTable /> }],
  ["how-it-works", { title: "How It Works", content: <HowItWorksTable /> }],
  ["screen-gallery", { title: "Screen Gallery" }],
  ["testimonials", { title: "Testimonials" }],
  ["mini-faq", { title: "Mini FAQ" }],
]);

type Props = {
  searchParams: Promise<{ section?: string | string[] }>;
};

async function getSection({ searchParams }: Props) {
  const { section = "hero" } = await searchParams;
  const page = typeof section === "string" && sections.get(section);
  if (!page) notFound();
  return page;
}

export async function generateMetadata(props: Props) {
  const { title } = await getSection(props);
  return { title: `${title} | LinkOnTap CRM` };
}

async function HomeContent(props: Props) {
  const { title, content, card } = await getSection(props);

  return (
    <CrmShell title={title}>
      {card ? (
        <Card variant="white" className="rounded-2xl border-navy/10 shadow-xs">
          {content}
        </Card>
      ) : content}
    </CrmShell>
  );
}

export default function CrmHomePage(props: Props) {
  return (
    <Suspense fallback={null}>
      <HomeContent {...props} />
    </Suspense>
  );
}
