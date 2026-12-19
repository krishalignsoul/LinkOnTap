import MiniFAQ from "@/components/LandingPanel/Home/MiniFAQ";

export const metadata = { title: "Support | LinkOnTap" };

export default function SupportPage() {
  return (
    <main className="bg-ivory">
      <h1 className="px-[5%] py-[clamp(48px,7vw,100px)] text-center text-[length:var(--font-size-title-subpage-hero,clamp(36px,5vw,72px))]">
        Support
      </h1>
      <MiniFAQ />
    </main>
  );
}
