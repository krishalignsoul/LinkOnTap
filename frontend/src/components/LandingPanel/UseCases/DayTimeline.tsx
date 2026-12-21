"use client";

import Timeline, { type TimelineMilestone } from "@/components/common/Timeline/Timeline";
import { dayTimelineContent } from "@/content/LandingPanel/UseCases/dayTimeline";

const [morning, afternoon, evening] = dayTimelineContent.steps;

const topMilestones: readonly TimelineMilestone[] = [
  {
    id: morning.id,
    heading: morning.time,
    subheading: morning.title,
    content: morning.description,
    imageUrl: morning.imageUrl,
    imageAlt: morning.imageAlt,
    order: 1,
  },
  {
    id: evening.id,
    heading: evening.time,
    subheading: evening.title,
    content: evening.description,
    imageUrl: evening.imageUrl,
    imageAlt: evening.imageAlt,
    order: 3,
  },
];

const bottomMilestones: readonly TimelineMilestone[] = [
  {
    id: afternoon.id,
    heading: afternoon.time,
    subheading: afternoon.title,
    content: afternoon.description,
    imageUrl: afternoon.imageUrl,
    imageAlt: afternoon.imageAlt,
    order: 2,
  },
];

export default function DayTimeline() {
  return (
    <Timeline
      title={dayTimelineContent.headline}
      subtitle={dayTimelineContent.subheadline}
      periodLabel={dayTimelineContent.rangeLabel}
      backgroundColor="var(--color-ivory)"
      textColor="var(--color-navy)"
      mutedTextColor="color-mix(in srgb, var(--color-ink) 78%, transparent)"
      activeColor="var(--color-navy)"
      imageUrl={dayTimelineContent.imageUrl}
      imageAlt={dayTimelineContent.imageAlt}
      topItems={topMilestones}
      bottomItems={bottomMilestones}
      duration={1.3}
    />
  );
}
