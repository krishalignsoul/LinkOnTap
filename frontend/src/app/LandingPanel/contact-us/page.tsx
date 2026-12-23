import ContactHero from "./ContactHero";
import QuickSupportRedirect from "./QuickSupportRedirect";
import SaveOurContact from "./SaveOurContact";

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
