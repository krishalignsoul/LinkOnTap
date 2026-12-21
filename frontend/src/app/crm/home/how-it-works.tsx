import HowItWorksTable from "@/components/crm/Home/HowItWorks/HowItWorksTable";
import CrmShell from "@/components/crm/layout/CrmShell";

export const metadata = { title: "How It Works | LinkOnTap CRM" };

export default function CrmHomeHowItWorksPage() {
  return (
    <CrmShell title="How It Works">
      <HowItWorksTable />
    </CrmShell>
  );
}
