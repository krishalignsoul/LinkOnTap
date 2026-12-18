import type { Metadata } from "next";
import { fontCssVars } from "@/lib/fonts";
import "./globals.css";
import Footer from "@/components/LandingPanel/layout/Footer";
import Header from "@/components/LandingPanel/layout/Header";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" style={fontCssVars}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
