import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { problemSolution } from "@/constants/LandingPanel/Home/problemSolution";

const icons = {
  cards: "M2 13h6l2 3h4l2-3h6v8H2zM2 13l3-6h4m11 2 2 4M5 10 16 2l5 7-9 6M10 10l5-4m-3 6 4-3",
  calendar: "M12 20H3V5h17v7M7 3v4m9-4v4M3 10h17M7 14h1m3 0h1M7 17h1M23 18a5 5 0 1 1-10 0 5 5 0 1 1 10 0M16.5 16.5a1.5 1.5 0 1 1 2.5 1.1l-1 .9m0 2v.1",
  keyboard: "M12 6V4h4V2M6 18H2V6h20v12h-4M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m11 0h1M9 22l-3-6 3 1v-4a1.5 1.5 0 0 1 3 0v5m3 4 3-6-3 1v-4a1.5 1.5 0 0 0-3 0",
  camera: "M2 7V2h5m10 0h5v5M2 17v5h5m10 0h5v-5M5 9h4l1-2h4l1 2h4v9H5zM15 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  tag: "M10 20 2 12 12 2h9v8M17 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M12 12h10v7l-3 3h-7zM15 15h4m-4 3h2",
  qr: "M2 2h8v8H2zM14 2h8v8h-8zM2 14h8v8H2zM5 5h2v2H5zM17 5h2v2h-2zM5 17h2v2H5zM14 14h3v3h5v5h-3m-5 0v-4m8-4h-1",
};

function ComparisonCard({ variant }: { variant: "before" | "after" }) {
  const { title, items } = problemSolution[variant];
  return (
    <Card
      variant={variant === "before" ? "dashed" : "outlined"}
      size="md"
      width="full"
      radius="md"
      className={variant === "before" ? "comparison-before pb-2" : "comparison-after pb-2"}
    >
      <h3>{title}</h3>
      <ul>
        {items.map(([icon, text]) => (
          <li key={icon}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={icons[icon]} />
            </svg>
            {text}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function ProblemSolution() {
  return (
    <section id="comparison" aria-labelledby="comparison-title" className="comparison-section">
      <div className="comparison-eyebrow">
        {problemSolution.eyebrow}
      </div>
      <h2 id="comparison-title">
        {problemSolution.headline.map(line => <span className="comparison-line" key={line}>{line}</span>)}
      </h2>
      <Container className="comparison-grid">
        <ComparisonCard variant="before" />
        <svg className="comparison-arrow" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden>
          <path d="M3 12h18m-8-8 8 8-8 8" />
        </svg>
        <ComparisonCard variant="after" />
      </Container>
    </section>
  );
}
