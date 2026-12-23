import Footer from "@/app/LandingPanel/layout/Footer";
import Header from "@/app/LandingPanel/layout/Header";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
