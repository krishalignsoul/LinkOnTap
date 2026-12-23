"use client";

import Container from "@/components/Container/Container";
import { HighlightedTextHero } from "@/components/HighlightedTextHero/HighlightedTextHero";
import { useCasesHero } from "@/content/LandingPanel/UseCases/hero";
import DownloadButton from "@/app/LandingPanel/layout/DownloadButton";

export default function UseCasesHero() {
  return (
    <section
      className="py-10 sm:py-16 bg-[var(--color-ivory)]"
      aria-label="Use Cases Hero"
    >
      <Container>
        <HighlightedTextHero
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
