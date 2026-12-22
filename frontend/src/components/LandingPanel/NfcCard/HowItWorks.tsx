import Container from "@/components/common/Container/Container";
import Timeline from "@/components/common/Timeline/Timeline";
import { nfcHowItWorks } from "@/content/LandingPanel/NfcCard/howItWorks";

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="nfc-how-heading" className="overflow-x-clip bg-ivory py-[clamp(56px,7vw,112px)]">
      <Container size="lg">
        <h2 id="nfc-how-heading" className="mb-10 text-center text-balance">{nfcHowItWorks.heading}</h2>
        <Timeline orientation="vertical" variant="alternating" items={nfcHowItWorks.steps} />
      </Container>
    </section>
  );
}
