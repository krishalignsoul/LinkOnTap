import type { Metadata } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import Footer from "@/components/LandingPanel/layout/Footer";
import Header from "@/components/LandingPanel/layout/Header";
import { hero } from "@/constants/LandingPanel/Home/hero";

export const metadata: Metadata = {
  title: "LinkOnTap | Digital Business Cards",
  description: hero.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
