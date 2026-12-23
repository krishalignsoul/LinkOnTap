import DayTimeline from "./DayTimeline";
import PersonaBreakdowns from "./PersonaBreakdowns";
import UseCasesHero from "./UseCasesHero";

export const metadata = { title: "Use Cases | LinkOnTap" };

export default function UseCasesPage() {
  return (
    <main className="bg-ivory">
      <UseCasesHero />
      <PersonaBreakdowns />
      <DayTimeline />
    </main>
  );
}
