import Card from "@/components/common/Card/Card";
import ProblemSolutionForm from "@/components/crm/Home/ProblemSolution/ProblemSolutionForm";
import CrmShell from "@/components/crm/layout/CrmShell";

export const metadata = { title: "Problem & Solution | LinkOnTap CRM" };

export default function CrmHomeProblemSolutionPage() {
  return (
    <CrmShell title="Problem & Solution">
      <Card variant="white" className="rounded-2xl border-navy/10 shadow-xs">
        <ProblemSolutionForm />
      </Card>
    </CrmShell>
  );
}
