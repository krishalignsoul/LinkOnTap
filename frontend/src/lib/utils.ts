import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Keep typography utilities separate from text colors when merging classes.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["title", "h1", "h2", "h3", "h4", "description", "button", "body", "caption", "navbar-text", "navbar-brand"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
