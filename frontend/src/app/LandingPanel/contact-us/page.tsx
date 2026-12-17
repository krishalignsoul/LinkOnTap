import OfficialCard from "@/components/LandingPanel/Home/OfficialCard";

export const metadata = { title: "Contact Us | LinkOnTap" };

export default function ContactUsPage() {
  return (
    <main className="landing-page">
      <h1>Contact Us</h1>
      <div className="landing-contact-card"><OfficialCard /></div>
    </main>
  );
}
