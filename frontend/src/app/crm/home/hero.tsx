import Card from "@/components/common/Card/Card";
import HeroForm from "@/components/crm/Home/HeroSection/HeroForm";
import CrmShell from "@/components/crm/layout/CrmShell";

export const metadata = { title: "Hero Section | LinkOnTap CRM" };

export default function CrmHomeHeroPage() {
  return (
    <CrmShell title="Hero Section">
      <Card variant="white" className="rounded-2xl border-navy/10 shadow-xs">
        <HeroForm />
      </Card>
    </CrmShell>
  );
}
