import QuickValueTable from "@/components/crm/Home/QuickValueStrip/QuickValueTable";
import CrmShell from "@/components/crm/layout/CrmShell";

export const metadata = { title: "Quick Value Strip | LinkOnTap CRM" };

export default function CrmHomeQuickValuePage() {
  return (
    <CrmShell title="Quick Value Strip">
      <QuickValueTable />
    </CrmShell>
  );
}
