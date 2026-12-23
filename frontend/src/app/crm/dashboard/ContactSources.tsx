import { crmOverviewContent } from "@/content/crm/Dashboard/dashboard";

export default function ContactSources() {
  const { breakdownHeading, breakdownSubtitle, breakdown } = crmOverviewContent;

  return (
    <section
      aria-labelledby="contact-sources-heading"
      className="flex flex-col justify-between rounded-2xl border border-navy/10 bg-white p-5 shadow-xs sm:p-6"
    >
      <div>
        <h2
          id="contact-sources-heading"
          className="font-[family-name:var(--font-heading)] text-h2 font-bold tracking-[-0.02em] text-navy"
        >
          {breakdownHeading}
        </h2>
        <p className="mt-1 text-caption text-ink/70">{breakdownSubtitle}</p>

        <div className="mt-6 space-y-5">
          {breakdown.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between gap-2 text-body">
                <span className="font-medium text-ink">{item.label}</span>
                <span className="font-semibold text-navy tabular-nums">
                  {item.value}{" "}
                  <span className="text-caption font-normal text-ink/60">
                    ({item.percent}%)
                  </span>
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-paper">
                <div
                  className="h-full rounded-full bg-navy"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-navy/10 bg-paper/70 p-4 text-caption leading-relaxed text-ink/80">
        <span className="font-semibold text-navy">Static preview:</span> All
        figures shown in this overview are sample UI data. Connect your backend
        API whenever you’re ready.
      </div>
    </section>
  );
}
