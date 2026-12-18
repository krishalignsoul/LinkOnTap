import DayTimeline from "@/components/LandingPanel/UseCases/DayTimeline";
import PersonaBreakdowns from "@/components/LandingPanel/UseCases/PersonaBreakdowns";
import UseCasesHero from "@/components/LandingPanel/UseCases/UseCasesHero";

export const metadata = { title: "Use Cases | LinkOnTap" };

export default function UseCasesPage() {
  return (
    <main className="landing-page">
      <UseCasesHero />
      <PersonaBreakdowns />
      <DayTimeline />
    </main>
  );
}
