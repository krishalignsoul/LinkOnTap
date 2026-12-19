import OfficialCard from "@/components/LandingPanel/Home/OfficialCard";

export const metadata = { title: "Contact Us | LinkOnTap" };

export default function ContactUsPage() {
  return (
    <main className="bg-ivory">
      <h1 className="px-[5%] py-[clamp(48px,7vw,100px)] text-center text-[length:var(--font-size-title-subpage-hero,clamp(36px,5vw,72px))]">
        Contact Us
      </h1>
      <div className="mx-auto w-[min(90%,384px)] pb-[72px]"><OfficialCard /></div>
    </main>
  );
}
