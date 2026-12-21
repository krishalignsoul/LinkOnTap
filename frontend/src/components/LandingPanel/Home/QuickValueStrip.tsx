import Container from "@/components/common/Container/Container";
import { benefits } from "@/content/LandingPanel/Home/quickValueStrip";

const icons = {
  scanner: (
    <>
      <path d="M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4" />
      <rect x="5" y="7.5" width="14" height="9" rx="1.5" />
      <path d="M2 12h20" />
    </>
  ),
  bookmark: (
    <>
      <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4Z" />
      <path d="M9 8h6m-6 4h4" />
    </>
  ),
  cards: (
    <>
      <rect x="2" y="6" width="15" height="11" rx="2" />
      <path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3h11A2.5 2.5 0 0 1 22 5.5v8A1.5 1.5 0 0 1 20.5 15H17" />
      <path d="M5.5 10.5h4m-4 3h6" />
    </>
  ),
  share: (
    <>
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="5" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4" />
    </>
  ),
};

export function QuickValueIcon({ icon, size = 30 }: {
  icon: keyof typeof icons;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[icon]}
    </svg>
  );
}

export default function QuickValueStrip() {
  return (
    <section
      aria-label="LinkOnTap benefits"
      className="relative rounded-t-[var(--panel-radius)] bg-white py-12 lg:py-20"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {benefits.map(({ icon, label }) => (
            <li key={icon} className="flex flex-col items-center gap-4 text-center">
              <span className="grid size-15 place-items-center rounded-full bg-ivory text-navy">
                <QuickValueIcon icon={icon} />
              </span>
              <span className="text-sm font-semibold text-balance lg:text-lg">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
