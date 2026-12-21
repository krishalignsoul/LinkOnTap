import Card from "@/components/common/Card/Card";
import LiveDemoForm from "@/components/crm/Home/LiveDemo/LiveDemoForm";
import CrmShell from "@/components/crm/layout/CrmShell";

export const metadata = { title: "Live Demo | LinkOnTap CRM" };

export default function CrmHomeLiveDemoPage() {
  return (
    <CrmShell title="Live Demo">
      <Card variant="white" className="rounded-2xl border-navy/10 shadow-xs">
        <LiveDemoForm />
      </Card>
    </CrmShell>
  );
}
