import type { Metadata } from "next";
import { fontCssVars } from "@/lib/fonts";
import "./globals.css";
import { siteConfig } from "@/config/landingpanel/site.config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" style={fontCssVars}>
      <body>{children}</body>
    </html>
  );
}
