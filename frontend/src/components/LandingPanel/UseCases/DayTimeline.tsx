"use client";

import Timeline, { type TimelineMilestone } from "@/components/ui/timeline";
import { ASSETS } from "@/constants/assets";
import { dayTimelineContent } from "@/content/LandingPanel/UseCases/dayTimeline";

const [morning, afternoon, evening] = dayTimelineContent.steps;

const topMilestones: readonly TimelineMilestone[] = [
  {
    id: morning.id,
    heading: morning.time,
    subheading: morning.title,
    content: morning.description,
    order: 1,
  },
  {
    id: evening.id,
    heading: evening.time,
    subheading: evening.title,
    content: evening.description,
    order: 3,
  },
];

const bottomMilestones: readonly TimelineMilestone[] = [
  {
    id: afternoon.id,
    heading: afternoon.time,
    subheading: afternoon.title,
    content: afternoon.description,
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
      imageUrl={ASSETS.images.featuresMeeting}
      imageAlt="Networking and digital business card sharing throughout the day"
      topItems={topMilestones}
      bottomItems={bottomMilestones}
      duration={1.3}
    />
  );
}
