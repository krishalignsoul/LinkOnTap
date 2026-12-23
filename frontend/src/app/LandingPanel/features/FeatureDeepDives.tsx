import { QRCodeSVG } from "qrcode.react";
import Timeline from "@/components/Timeline/Timeline";
import { deepDives, meetingNote } from "@/content/LandingPanel/Features/featureDeepDives";
import { demo, personalCard, vCard } from "@/content/LandingPanel/Home/hero";
import ScannerPreview from "@/app/LandingPanel/home/ScannerPreview";

function ContactFields({ title }: { title: string }) {
  return (
    <div className="grid w-[min(100%,246px)] gap-[10px] rounded-[16px] bg-white p-[22px] text-[14px] font-medium shadow-[0_12px_26px_color-mix(in_srgb,var(--color-navy)_14%,transparent)] max-[700px]:p-4 [&>span+span]:border-t [&>span+span]:border-[var(--rule)] [&>span+span]:pt-2">
      <strong className="text-[16px]">{title}</strong>
      <span>{demo.name}</span>
      <span>{demo.company}</span>
      <span>{demo.email}</span>
    </div>
  );
}

function ContactProfile({ favourite = false }) {
  return (
    <div className="grid w-[min(100%,246px)] justify-items-center gap-[10px] rounded-[16px] bg-white p-[22px] text-center text-[14px] font-medium shadow-[0_12px_26px_color-mix(in_srgb,var(--color-navy)_14%,transparent)] max-[700px]:p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">MP</span>
      <strong className="text-[16px]">{demo.name} {favourite && "★"}</strong>
      {favourite ? (
        <div className="flex flex-wrap justify-center gap-2">
          {demo.labels.map(label => (
            <span className="rounded-full bg-sky/20 px-3 py-1 text-xs font-semibold" key={label}>{label}</span>
          ))}
        </div>
      ) : (
        <>
          <span className="border-t border-[var(--rule)] pt-2">{demo.role} · {demo.company}</span>
          <span className="rounded-[24px] bg-navy px-4 py-2 text-[12px] font-bold text-white">Save Contact</span>
        </>
      )}
    </div>
  );
}

function SampleCard({ business = false }) {
  return (
    <div className="grid w-[min(100%,246px)] justify-items-center gap-[10px] rounded-[16px] bg-white p-[22px] text-center text-[14px] font-medium shadow-[0_12px_26px_color-mix(in_srgb,var(--color-navy)_14%,transparent)] max-[700px]:p-4">
      <strong className="text-[16px]">{business ? "Business" : "Personal"}</strong>
      <QRCodeSVG value={business ? vCard : personalCard} size={124} marginSize={4}
        fgColor="var(--color-ink)" bgColor="var(--color-white)" />
      <span className="border-t border-[var(--rule)] pt-2">{business ? demo.company : demo.name}</span>
    </div>
  );
}

const previews = {
  "card-scanner": [<ScannerPreview key="scan" />, <ContactFields key="fields" title="✓ Details captured" />],
  "labels-notes": [
    <ContactProfile key="profile" favourite />,
    <div
      className="grid w-[min(100%,246px)] gap-[10px] rounded-[16px] bg-white p-[22px] text-[14px] font-medium shadow-[0_12px_26px_color-mix(in_srgb,var(--color-navy)_14%,transparent)] max-[700px]:p-4"
      key="note"
    >
      <strong className="text-[16px]">Meeting notes</strong>{meetingNote}
    </div>,
  ],
  "digital-cards": [<SampleCard key="personal" />, <SampleCard key="business" business />],
  "one-tap-save": [<ContactProfile key="browser" />, <ContactFields key="save" title="Add Contact" />],
};

export default function FeatureDeepDives() {
  return (
    <section
      className="bg-white px-[5%] py-[clamp(56px,7vw,112px)] [--muted:color-mix(in_srgb,var(--color-ink)_70%,var(--color-white))] [--rule:color-mix(in_srgb,var(--color-navy)_16%,transparent)]"
      aria-labelledby="dives-title"
    >
      <h2 id="dives-title" className="mb-[1.2em] text-center">Feature deep-dives</h2>
      <Timeline
        orientation="vertical"
        items={deepDives.map(({ id, title, label, description }) => ({
          id,
          label,
          content: (
            <>
              <h3
                id={`${id}-title`}
                className="text-[length:var(--font-size-title-subsection,clamp(22px,2vw,30px))] leading-[1.2] tracking-[-0.035em] text-navy"
              >
                {title}
              </h3>
              <p className="mt-3 text-[length:var(--font-size-desc-lead,clamp(16px,1.2vw,18px))] leading-[1.6] text-[var(--muted)]">
                {description}
              </p>
              <div
                className="mt-[26px] mb-[6px] grid grid-cols-2 overflow-hidden rounded-[16px] text-navy max-[700px]:grid-cols-1"
                aria-hidden
              >
                {previews[id].map((screen, sIdx) => (
                  <div
                    key={screen.key}
                    className={
                      sIdx === 0
                        ? "grid min-h-[clamp(260px,23vw,344px)] place-items-center bg-paper px-[8%] py-8 max-[700px]:min-h-[196px] max-[700px]:px-[5%] max-[700px]:py-6"
                        : "grid min-h-[clamp(260px,23vw,344px)] place-items-center bg-[color-mix(in_srgb,var(--color-sky)_44%,var(--color-white))] px-[8%] py-8 max-[700px]:min-h-[196px] max-[700px]:px-[5%] max-[700px]:py-6"
                    }
                  >
                    {screen}
                  </div>
                ))}
              </div>
            </>
          ),
        }))}
      />
    </section>
  );
}
