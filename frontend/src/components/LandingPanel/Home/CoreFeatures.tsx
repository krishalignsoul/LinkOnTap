"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { ASSETS } from "@/constants/assets";
import { features } from "@/content/LandingPanel/Home/coreFeatures";

const cards = [
  { id: "card-scanner", image: ASSETS.images.coreScan, ...features.scan },
  { id: "labels-notes", image: ASSETS.images.coreOrganise, ...features.organise },
  { id: "digital-cards", image: ASSETS.images.coreShare, ...features.share },
];

export default function CoreFeatures() {
  const [open, setOpen] = useState(false);

  return (
    <section id="features" aria-labelledby="features-heading" className="features-section">
      <Container className="features-header">
        <h2 id="features-heading">{features.heading}</h2>
        <Button
          variant="secondary"
          className="features-explore-btn gap-2 px-3"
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
          <Card id="features-all" variant="paper" size="lg" width="full" radius="lg" className="features-groups">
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
        {cards.map(({ id, image, title, description }) => (
          <Card key={id} as="article" id={id} variant="paper" size="none" width="full" radius="md">
            <div className="features-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <div className="features-illustration">
              <Image src={image} alt="" fill unoptimized className="object-contain" />
            </div>
          </Card>
        ))}
      </Container>
    </section>
  );
}
