import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "@fontsource-variable/montserrat";
import { fontConfig } from "@/config/landingpanel/fonts";
import "./globals.css";
import { siteConfig } from "@/config/landingpanel/site.config";

const fontCssVars = {
  "--font-family": fontConfig.defaultFontFamily,
  "--font-sans": fontConfig.defaultFontFamily,
  "--font-heading": fontConfig.defaultHeadingFont,
  "--font-description": fontConfig.defaultDescriptionFont,
  "--font-button": fontConfig.defaultButtonFont,
  "--font-body": fontConfig.defaultBodyFont,
  "--button-scale": `var(--font-scale-${fontConfig.defaultButtonSize})`,
  "--title-scale": `var(--font-scale-${fontConfig.defaultTitleSize})`,
  "--description-scale": `var(--font-scale-${fontConfig.defaultDescriptionSize})`,
  "--text-scale": `var(--font-scale-${fontConfig.defaultTextSize})`,
} as CSSProperties;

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
