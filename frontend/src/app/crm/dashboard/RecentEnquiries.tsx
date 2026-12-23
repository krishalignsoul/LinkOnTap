import {
  type EnquiryRow,
  crmOverviewContent,
} from "@/content/crm/Dashboard/dashboard";

const statusStyles: Record<EnquiryRow["status"], string> = {
  New: "bg-navy text-white",
  "In Progress": "bg-sky/25 text-navy",
  Resolved: "bg-paper text-ink/80",
};

export default function RecentEnquiries() {
  const { enquiriesHeading, enquiriesSubtitle, enquiries } = crmOverviewContent;

  return (
    <section
      aria-labelledby="recent-enquiries-heading"
      className="rounded-2xl border border-navy/10 bg-white shadow-xs"
    >
      <div className="border-b border-navy/10 px-5 py-4 sm:px-6">
        <h2
          id="recent-enquiries-heading"
          className="font-[family-name:var(--font-heading)] text-h2 font-bold tracking-[-0.02em] text-navy"
        >
          {enquiriesHeading}
        </h2>
        <p className="mt-0.5 text-caption text-ink/70">{enquiriesSubtitle}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-body">
          <thead className="border-b border-navy/10 bg-paper/50 text-caption uppercase tracking-[0.06em] text-navy/65">
            <tr>
              <th className="px-5 py-3 font-semibold sm:px-6">Name</th>
              <th className="px-5 py-3 font-semibold">Topic</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 text-right font-semibold sm:px-6">
                Received
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {enquiries.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-paper/35">
                <td className="px-5 py-3.5 sm:px-6">
                  <p className="font-semibold text-navy">{row.name}</p>
                  <p className="text-caption text-ink/60">{row.email}</p>
                </td>
                <td className="px-5 py-3.5 text-ink/85">{row.topic}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-caption font-semibold ${statusStyles[row.status]}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right text-caption text-ink/65 sm:px-6">
                  {row.receivedAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
