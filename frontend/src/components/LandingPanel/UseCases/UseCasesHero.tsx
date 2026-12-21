"use client";

import Container from "@/components/common/Container/Container";
import { FigmaBrandHero } from "@/components/common/FigmaBrandHero/FigmaBrandHero";
import { useCasesHero } from "@/content/LandingPanel/UseCases/hero";
import DownloadButton from "../layout/DownloadButton";

export default function UseCasesHero() {
  return (
    <section
      className="py-10 sm:py-16 bg-[var(--color-ivory)]"
      aria-label="Use Cases Hero"
    >
      <Container>
        <FigmaBrandHero
          badge={useCasesHero.badge}
          accessibleHeadline={useCasesHero.accessibleHeadline}
          topLines={useCasesHero.topLines}
          highlightedText={useCasesHero.highlightedText}
          bottomLines={useCasesHero.bottomLines}
          replayLabel={null}
          cursors={[]}
          actions={
            <DownloadButton label={useCasesHero.primaryCta} variant="primary" />
          }
          className="max-w-none py-14 sm:py-20"
        />
      </Container>
    </section>
  );
}
