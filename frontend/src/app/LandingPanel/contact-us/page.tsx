import ContactHero from "@/components/LandingPanel/Contact/ContactHero";
import QuickSupportRedirect from "@/components/LandingPanel/Contact/QuickSupportRedirect";
import SaveOurContact from "@/components/LandingPanel/Contact/SaveOurContact";

export const metadata = { title: "Contact Us | LinkOnTap" };

export default function ContactUsPage() {
  return (
    <main className="bg-paper">
      <ContactHero />
      <SaveOurContact />
      <QuickSupportRedirect />
    </main>
  );
}
