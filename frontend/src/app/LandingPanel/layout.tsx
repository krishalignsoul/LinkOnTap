import Footer from "@/components/LandingPanel/layout/Footer";
import Header from "@/components/LandingPanel/layout/Header";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
