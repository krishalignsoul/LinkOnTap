import { QRCodeSVG } from "qrcode.react";
import { deepDives, meetingNote } from "@/constants/LandingPanel/Features/featureDeepDives";
import { demo, personalCard, vCard } from "@/constants/LandingPanel/Home/hero";
import ScannerPreview from "../Home/ScannerPreview";

function ContactFields({ title }: { title: string }) {
  return (
    <div className="dive-sheet">
      <strong>{title}</strong>
      <span>{demo.name}</span>
      <span>{demo.company}</span>
      <span>{demo.email}</span>
    </div>
  );
}

function ContactProfile({ favourite = false }) {
  return (
    <div className="dive-sheet dive-profile">
      <span className="features-initials">MP</span>
      <strong>{demo.name} {favourite && "★"}</strong>
      {favourite ? (
        <div className="features-tags">
          {demo.labels.map(label => <span className="features-tag" key={label}>{label}</span>)}
        </div>
      ) : (
        <>
          <span>{demo.role} · {demo.company}</span>
          <span className="dive-caption">Save Contact</span>
        </>
      )}
    </div>
  );
}

function SampleCard({ business = false }) {
  return (
    <div className="dive-sheet dive-profile">
      <strong>{business ? "Business" : "Personal"}</strong>
      <QRCodeSVG value={business ? vCard : personalCard} size={124} marginSize={4}
        fgColor="var(--color-ink)" bgColor="var(--color-white)" />
      <span>{business ? demo.company : demo.name}</span>
    </div>
  );
}

const previews = {
  "card-scanner": [<ScannerPreview key="scan" />, <ContactFields key="fields" title="✓ Details captured" />],
  "labels-notes": [
    <ContactProfile key="profile" favourite />,
    <div className="dive-sheet" key="note"><strong>Meeting notes</strong>{meetingNote}</div>,
  ],
  "digital-cards": [<SampleCard key="personal" />, <SampleCard key="business" business />],
  "one-tap-save": [<ContactProfile key="browser" />, <ContactFields key="save" title="Add Contact" />],
};

export default function FeatureDeepDives() {
  return (
    <section className="dives" aria-labelledby="dives-title">
      <h2 id="dives-title">Feature deep-dives</h2>
      {deepDives.map(({ id, title, label, description, tips }, index) => (
        <article key={id} id={id} className="dive" aria-labelledby={`${id}-title`}>
          <div className="dive-marker" aria-hidden>
            <span>{String(index + 1).padStart(2, "0")}</span>{label}
          </div>
          <div className="dive-content">
            <h3 id={`${id}-title`}>{title}</h3>
            <p>{description}</p>
            <div className="dive-preview" aria-hidden>
              {previews[id].map(screen => <div key={screen.key}>{screen}</div>)}
            </div>
            {tips.map(([topic, text], i) => (
              <details key={topic} name={id} open={i === 0}>
                <summary><span>{topic}</span></summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
