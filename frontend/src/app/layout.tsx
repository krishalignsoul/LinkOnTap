import type { Metadata } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { hero } from "@/constants/LandingPanel/Home/hero";

export const metadata: Metadata = {
  title: "LinkOnTap | Digital Business Cards",
  description: hero.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
