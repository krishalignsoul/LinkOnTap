import { MessageSquare, QrCode, ScanLine, Users } from "lucide-react";
import { crmOverviewContent } from "@/content/crm/Dashboard/dashboard";

const statIcons = {
  "total-contacts": Users,
  "cards-scanned": ScanLine,
  "digital-shares": QrCode,
  "open-enquiries": MessageSquare,
} as const;

export default function StatsCards() {
  const { stats } = crmOverviewContent;

  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {stats.map((stat) => {
        const Icon = statIcons[stat.id as keyof typeof statIcons] ?? Users;
        return (
          <article
            key={stat.id}
            className="rounded-2xl border border-navy/10 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-caption font-semibold uppercase tracking-[0.06em] text-navy/65">
                {stat.label}
              </span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper text-navy">
                <Icon size={18} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-heading)] text-h1 font-bold tracking-[-0.03em] text-navy tabular-nums">
              {stat.value}
            </p>
            <p
              className={`mt-1.5 text-caption font-medium ${
                stat.trend === "up" ? "text-navy/80" : "text-ink/65"
              }`}
            >
              {stat.change}
            </p>
          </article>
        );
      })}
    </section>
  );
}
