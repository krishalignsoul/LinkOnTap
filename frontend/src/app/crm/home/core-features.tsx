import CoreFeaturesTable from "@/components/crm/Home/CoreFeatures/CoreFeaturesTable";
import CrmShell from "@/components/crm/layout/CrmShell";

export const metadata = { title: "Core Features | LinkOnTap CRM" };

export default function CrmHomeCoreFeaturesPage() {
  return (
    <CrmShell title="Core Features">
      <CoreFeaturesTable />
    </CrmShell>
  );
}
