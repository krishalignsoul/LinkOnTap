import Container from "@/components/Container/Container";
import { shareAnywhere } from "@/content/LandingPanel/DigitalCards/shareAnywhere";

export default function ShareAnywhere() {
  return (
    <section className="bg-ivory py-[clamp(56px,7vw,112px)] text-center">
      <Container>
        <h2 className="text-title mx-auto max-w-[28ch] text-balance">{shareAnywhere.heading}</h2>
        <ul className="my-8 flex flex-wrap justify-center gap-3">
          {shareAnywhere.channels.map(channel => (
            <li key={channel} className="rounded-full bg-white px-5 py-3 text-body font-bold text-navy">{channel}</li>
          ))}
        </ul>
        <p className="mx-auto max-w-[60ch] text-balance">{shareAnywhere.description}</p>
      </Container>
    </section>
  );
}
