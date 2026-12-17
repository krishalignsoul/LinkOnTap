"use client";

import { useState } from "react";
import ScannerPreview from "./ScannerPreview";
import { features } from "@/constants/LandingPanel/Home/coreFeatures";
import { demo } from "@/constants/LandingPanel/Home/hero";
import DigitalCardPreview from "./DigitalCardPreview";

function FeatureCopy({ title, description }: typeof features.scan) {
  return (
    <div className="features-copy">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function CoreFeatures() {
  const [open, setOpen] = useState(false);

  return (
    <section id="features" aria-labelledby="features-heading" className="features-section">
      <div className="features-header">
        <h2 id="features-heading">{features.heading}</h2>
        <button type="button" className="features-explore-btn" aria-expanded={open}
          aria-controls="features-all" onClick={() => setOpen(!open)}>
          {features.explore} <span aria-hidden>→</span>
        </button>
      </div>
      {open && (
        <div id="features-all" className="features-groups">
          {features.groups.map(group => (
            <div key={group.title}>
              <h3 className="features-group-title">{group.title}</h3>
              <ul className="features-list">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
      <div className="features-grid">
        <article id="card-scanner">
          <FeatureCopy {...features.scan} />
          <ScannerPreview />
        </article>
        <article id="labels-notes">
          <FeatureCopy {...features.organise} />
          <div className="features-note" aria-hidden>
            <div className="features-contact">
              <span className="features-initials">MP</span>
              <strong>{demo.name}</strong>
              <svg width="18" height="22" viewBox="0 0 18 22" className="features-bookmark">
                <path d="M1 3Q1 1 3 1H15Q17 1 17 3V21L9 16 1 21Z" />
              </svg>
            </div>
            <div className="features-tags">
              {demo.labels.map(label => <span className="features-tag" key={label}>{label}</span>)}
            </div>
            <span className="features-meeting-note">{demo.note}</span>
          </div>
        </article>
        <article id="digital-cards" className="features-tall">
          <FeatureCopy {...features.share} />
          <DigitalCardPreview />
        </article>
      </div>
    </section>
  );
}
