"use client";

import { useState } from "react";
import { ExternalLink, RotateCcw, Save } from "lucide-react";
import { OutlinedInput, OutlinedTextarea } from "@/components/common/FloatingInput/FloatingInput";
import { LANDING_ROUTES } from "@/constants/routes";
import { hero } from "@/content/LandingPanel/Home/hero";
import HeroSvgField from "./HeroSvgField";

const defaults = {
  ...hero,
  primaryUrl: LANDING_ROUTES.home + LANDING_ROUTES.download,
  secondaryUrl: LANDING_ROUTES.liveDemo,
};

function buttonHref(value: string) {
  const url = value.trim();
  if (!/^(https?:\/\/|\/(?![\/\\]))/i.test(url) || /\s/.test(url)) return null;
  try {
    if (url.startsWith("/")) return url;
    return new URL(url).href;
  } catch {
    return null;
  }
}

export default function HeroForm() {
  const [svgVersion, setSvgVersion] = useState(0);
  const [content, setContent] = useState(defaults);

  return (
    <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-6">
      <div>
        <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">Edit hero section</h2>
        <p className="mt-1 text-sm text-ink/70">
          Edits are temporary and won’t affect the landing page.
        </p>
      </div>
      {content.headline.map((line, index) => (
        <OutlinedInput
          key={index}
          id={`hero-headline-${index + 1}`}
          label={`Headline line ${index + 1}`}
          required
          value={line}
          onChange={(event) => {
            const headline = [...content.headline];
            headline[index] = event.target.value;
            setContent({ ...content, headline });
          }}
        />
      ))}
      <OutlinedTextarea
        id="hero-description"
        label="Description"
        required
        rows={4}
        value={content.description}
        onChange={(event) => setContent({ ...content, description: event.target.value })}
      />
      {(["primary", "secondary"] as const).map((key) => {
        const name = key === "primary" ? "Primary" : "Secondary";
        const urlKey = `${key}Url` as const;
        const href = buttonHref(content[urlKey]);
        return (
          <div key={key} className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <OutlinedInput
              id={`hero-${key}`}
              label={`${name} button label`}
              required
              value={content[key]}
              onChange={(event) => setContent({ ...content, [key]: event.target.value })}
            />
            <div className="min-w-0 space-y-2">
              <OutlinedInput
                id={`hero-${key}-url`}
                label={`${name} button URL`}
                inputMode="url"
                placeholder="https://example.com"
                required
                aria-invalid={!href}
                aria-describedby={`hero-${key}-destination`}
                value={content[urlKey]}
                onChange={(event) => setContent({ ...content, [urlKey]: event.target.value })}
              />
              <div id={`hero-${key}-destination`} className="text-sm">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-navy underline underline-offset-4"
                  >
                    Test {content[key].trim() || name + " button"}
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="text-red-700">Enter an HTTP or HTTPS URL or a path starting with /.</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <HeroSvgField key={svgVersion} />
      <div className="flex flex-wrap items-center gap-4 border-t border-navy/10 pt-5 text-sm font-semibold">
        <button type="button" onClick={() => { setContent(defaults); setSvgVersion((v) => v + 1); }} className="flex cursor-pointer items-center gap-2 hover:underline">
          <RotateCcw size={15} /> Restore defaults
        </button>
        <button type="submit" disabled className="ml-auto flex cursor-not-allowed items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-white opacity-50">
          <Save size={16} /> Save changes
        </button>
      </div>
    </form>
  );
}
