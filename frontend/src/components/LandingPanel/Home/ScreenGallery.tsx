import Container from "@/components/common/Container/Container";
import { demo } from "@/constants/LandingPanel/Home/hero";
import { gallery } from "@/constants/LandingPanel/Home/screenGallery";

function Profile() {
  return (
    <div className="gallery-profile">
      <span aria-hidden>MP</span>
      <strong>{demo.name}</strong>
      <small>{demo.role} · {demo.company}</small>
    </div>
  );
}

function Scanner() {
  return (
    <>
      <strong>Card Scanner</strong>
      <div className="gallery-camera">
        <div>
          <strong>{demo.company}</strong>
          <span>{demo.name}</span>
          <span>{demo.email}</span>
        </div>
      </div>
      <div className="gallery-sheet">
        <strong>✓ Details captured</strong>
        <span>{demo.name}</span>
        <span>{demo.role}</span>
        <span>{demo.email}</span>
      </div>
    </>
  );
}

function Notes() {
  return (
    <>
      <strong>Contact details</strong>
      <Profile />
      <div className="gallery-sheet">
        <strong>Labels <span className="gallery-bookmark" aria-label="Bookmarked">★</span></strong>
        <div className="gallery-labels">
          {gallery.labels.map(label => <span key={label}>{label}</span>)}
        </div>
        <strong>Meeting notes</strong>
        <span>{gallery.notes}</span>
      </div>
    </>
  );
}

export default function ScreenGallery() {
  return (
    <section aria-labelledby="gallery-heading" className="gallery-section">
      <Container className="gallery-banner">
        <div className="gallery-phone" aria-hidden><Scanner /></div>
        <div className="gallery-copy">
          <h2 id="gallery-heading">{gallery.title}</h2>
          <p>{gallery.subtitle}</p>
        </div>
        <div className="gallery-phone" aria-hidden><Notes /></div>
      </Container>
    </section>
  );
}
