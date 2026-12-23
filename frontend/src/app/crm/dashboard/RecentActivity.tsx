import { MessageSquare, NotebookPen, QrCode, ScanLine } from "lucide-react";
import Container from "@/components/Container/Container";
import {
  type ActivityItem,
  crmOverviewContent,
} from "@/content/crm/Dashboard/dashboard";

const activityIcons: Record<ActivityItem["category"], typeof ScanLine> = {
  Scan: ScanLine,
  Share: QrCode,
  Enquiry: MessageSquare,
  Note: NotebookPen,
};

export default function RecentActivity() {
  const { activityHeading, activity } = crmOverviewContent;

  return (
    <section
      aria-labelledby="recent-activity-heading"
      className="rounded-2xl border border-navy/10 bg-white py-5 shadow-xs sm:py-6"
    >
      <Container>
        <h2
          id="recent-activity-heading"
          className="font-[family-name:var(--font-heading)] text-h2 font-bold tracking-[-0.02em] text-navy"
        >
          {activityHeading}
        </h2>
        <ul className="mt-4 divide-y divide-navy/10">
          {activity.map((item) => {
            const Icon = activityIcons[item.category];
            return (
              <li
                key={item.id}
                className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper text-navy">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <p className="text-body font-semibold text-navy">
                      {item.title}
                    </p>
                    <span className="text-caption text-ink/55">{item.time}</span>
                  </div>
                  <p className="mt-0.5 text-caption leading-relaxed text-ink/75">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
