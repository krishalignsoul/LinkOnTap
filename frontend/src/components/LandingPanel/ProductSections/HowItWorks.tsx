import Container from "@/components/common/Container/Container";
import Timeline from "@/components/common/Timeline/Timeline";

interface HowItWorksProps {
  content: {
    heading: string;
    steps: readonly {
      title: string;
      description: string;
      image: string;
    }[];
  };
}

export default function HowItWorks({ content }: HowItWorksProps) {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="overflow-x-clip bg-white py-[clamp(56px,7vw,112px)]">
      <Container size="lg">
        <h2 id="how-heading" className="mb-10 text-center text-balance">{content.heading}</h2>
        <Timeline
          orientation="vertical"
          variant="alternating"
          items={content.steps}
        />
      </Container>
    </section>
  );
}
