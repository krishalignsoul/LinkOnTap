import { Suspense } from "react";
import { notFound } from "next/navigation";
import * as Hero from "./hero";
import * as QuickValue from "./quick-value";
import * as LiveDemo from "./live-demo";
import * as ProblemSolution from "./problem-solution";
import * as CoreFeatures from "./core-features";
import * as HowItWorks from "./how-it-works";
import * as ScreenGallery from "./screen-gallery";
import * as Testimonials from "./testimonials";
import * as MiniFaq from "./mini-faq";

const sections = new Map([
  ["hero", Hero],
  ["quick-value", QuickValue],
  ["live-demo", LiveDemo],
  ["problem-solution", ProblemSolution],
  ["core-features", CoreFeatures],
  ["how-it-works", HowItWorks],
  ["screen-gallery", ScreenGallery],
  ["testimonials", Testimonials],
  ["mini-faq", MiniFaq],
]);

type Props = {
  searchParams: Promise<{ section?: string | string[] }>;
};

async function getSection({ searchParams }: Props) {
  const { section } = await searchParams;
  if (section === undefined) return Hero;
  const page = typeof section === "string" && sections.get(section);
  if (!page) notFound();
  return page;
}

export async function generateMetadata(props: Props) {
  const page = await getSection(props);
  return page.metadata;
}

async function HomeContent(props: Props) {
  const page = await getSection(props);
  const Content = page.default;
  return <Content />;
}

export default function CrmHomePage(props: Props) {
  return (
    <Suspense fallback={null}>
      <HomeContent {...props} />
    </Suspense>
  );
}
