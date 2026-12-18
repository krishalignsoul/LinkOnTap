import { deepDives } from "./featureDeepDives";

export const featuresHero = {
  label: "LinkOnTap Features",
  headline: "Everything you need to scan, organise and share contacts.",
  jumps: deepDives.map(({ label, id }) => [label, `#${id}`] as const),
  download: "Download App",
  demo: "Try the live card demo",
} as const;
