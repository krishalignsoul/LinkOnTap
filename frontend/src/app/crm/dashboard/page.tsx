import CrmShell from "@/app/crm/layout/CrmShell";
import { crmOverviewContent } from "@/content/crm/Dashboard/dashboard";
import ContactSources from "./ContactSources";
import RecentActivity from "./RecentActivity";
import RecentEnquiries from "./RecentEnquiries";
import StatsCards from "./StatsCards";

export const metadata = { title: "Overview | LinkOnTap CRM" };

export default function CrmDashboardPage() {
  const { pageTitle, greeting, subtitle } = crmOverviewContent;

  return (
    <CrmShell title={pageTitle} subtitle={`${greeting} — ${subtitle}`}>
      <p className="text-body text-ink/75 sm:hidden">
        {greeting} — {subtitle}
      </p>

      <StatsCards />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.45fr_0.95fr]">
        <RecentActivity />
        <ContactSources />
      </div>

      <RecentEnquiries />
    </CrmShell>
  );
}
