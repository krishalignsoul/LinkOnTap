"use client";

import { useState } from "react";
import Button from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import ScannerPreview from "./ScannerPreview";
import { features } from "@/content/LandingPanel/Home/coreFeatures";
import { demo } from "@/content/LandingPanel/Home/hero";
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
      <Container className="features-header">
        <h2 id="features-heading">{features.heading}</h2>
        <Button
          variant="ghost"
          size="sm"
          className="features-explore-btn"
          aria-expanded={open}
          aria-controls="features-all"
          onClick={() => setOpen(!open)}
          rightIcon={<span aria-hidden className="features-explore-arrow">→</span>}
        >
          {features.explore}
        </Button>
      </Container>
      {open && (
        <Container>
          <Card id="features-all" variant="white" size="lg" width="full" radius="lg" className="features-groups">
            {features.groups.map(group => (
              <div key={group.title}>
                <h3 className="features-group-title">{group.title}</h3>
                <ul className="features-list">
                  {group.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </Card>
        </Container>
      )}
      <Container className="features-grid">
        <Card as="article" id="card-scanner" variant="white" size="md" width="full" radius="lg">
          <FeatureCopy {...features.scan} />
          <ScannerPreview />
        </Card>
        <Card as="article" id="labels-notes" variant="white" size="md" width="full" radius="lg">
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
        </Card>
        <Card as="article" id="digital-cards" variant="white" size="md" width="full" radius="lg" className="features-tall pb-0">
          <FeatureCopy {...features.share} />
          <DigitalCardPreview />
        </Card>
      </Container>
    </section>
  );
}
