"use client";

import { useState } from "react";
import { ExternalLink, RotateCcw, Save } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { OutlinedInput, OutlinedTextarea } from "@/components/common/FloatingInput/FloatingInput";
import { useSiteOrigin } from "@/components/LandingPanel/Home/OfficialCard";
import { cardPreviewUrl, contact, contactDownload, liveDemo } from "@/content/LandingPanel/Home/liveDemo";

function getDefaults(origin: string) {
  return {
    ...liveDemo,
    ...contact,
    primaryUrl: "",
    cardUrl: cardPreviewUrl(origin),
    email: contact.email ?? "",
    website: contact.website || origin,
  };
}

function getPreviewUrl(value: string, origin: string) {
  value = value.trim();
  if (!origin || !/^(https?:\/\/|\/(?![\/\\]))/i.test(value)) return null;
  try {
    const url = value.startsWith("/") ? new URL(value, origin) : new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

type Fields = ReturnType<typeof getDefaults>;

export default function LiveDemoForm() {
  const origin = useSiteOrigin();
  const [draft, setDraft] = useState<Partial<Fields>>({});
  const content = { ...getDefaults(origin), ...draft };
  const url = getPreviewUrl(content.cardUrl, origin);

  function field(key: keyof Fields) {
    return {
      id: `live-demo-${key}`,
      value: content[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.target.value;
        setDraft((current) => ({ ...current, [key]: value }));
      },
    };
  }

  return (
    <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-6">
      <div>
        <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
          Edit live demo
        </h2>
        <p className="mt-1 text-sm text-ink/70">
          Edits are temporary and won’t affect the landing page.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_2fr] sm:gap-6">
        <OutlinedInput {...field("badge")} label="Badge" required />
        <OutlinedInput {...field("headline")} label="Headline" required />
      </div>
      <div>
        <OutlinedTextarea {...field("description")} label="Description" rows={4} required />
        <p className="mt-2 text-xs text-ink/70">
          The primary button label appears in bold at the end of this description.
        </p>
      </div>
      {([
        { name: "Primary", label: "save", destination: "primaryUrl" },
        { name: "Secondary", label: "preview", destination: "cardUrl" },
      ] as const).map(({ name, label, destination }) => {
        const primary = destination === "primaryUrl";
        const useDownload = primary && !content.primaryUrl.trim();
        const href = primary ? getPreviewUrl(content.primaryUrl, origin) : url;
        const statusId = `live-demo-${destination}-status`;

        return (
          <div key={destination} className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <OutlinedInput {...field(label)} label={`${name} button label`} required />
            <div>
              <OutlinedInput
                {...field(destination)}
                label={`${name} button URL`}
                placeholder={primary ? "Leave blank to download the contact" : "https://example.com"}
                inputMode="url"
                required={!primary}
                aria-describedby={statusId}
                aria-invalid={!!origin && !useDownload && !href}
              />
              <div id={statusId} className="mt-2 text-sm">
                {useDownload ? (
                  <a {...contactDownload(origin)} className="font-semibold text-navy underline underline-offset-4">
                    Download original contact (.vcf)
                  </a>
                ) : href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-navy underline underline-offset-4">
                    Test {content[label].trim() || `${name} button`}
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : origin && (
                  <span className="text-red-700">Enter an HTTP or HTTPS URL or a path starting with /.</span>
                )}
              </div>
            </div>
          </div>
        );
      })}

      <fieldset className="min-w-0 border-t border-navy/10 pt-5">
        <legend className="pr-3 font-semibold">Live card and QR code</legend>
        <div className="grid items-start gap-6 sm:grid-cols-[1fr_10rem]">
          <div className="min-w-0 space-y-2">
            <OutlinedInput {...field("caption")} label="QR code caption" required />
            <p className="text-xs text-ink/70">The QR code uses the secondary button URL.</p>
          </div>
          <figure className="mx-auto w-40 rounded-xl border border-navy/10 p-3 text-center">
            {url && url.length <= 2000 ? (
              <QRCodeSVG title={content.name} value={url} size={134} marginSize={4} />
            ) : (
              <p className="grid h-[134px] place-items-center text-xs text-ink/70">
                {url ? "Shorten the URL to generate a QR code." : "QR code unavailable"}
              </p>
            )}
            <figcaption className="wrap-anywhere text-xs font-semibold">{content.caption}</figcaption>
          </figure>
        </div>
      </fieldset>

      <fieldset className="min-w-0 border-t border-navy/10 pt-5">
        <legend className="pr-3 font-semibold">Contact card</legend>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          <OutlinedInput {...field("name")} label="Display name" required />
          <OutlinedInput {...field("role")} label="Role" required />
          <OutlinedInput {...field("tagline")} label="Tagline" className="sm:col-span-2" required />
          <OutlinedInput {...field("email")} label="Email address" type="email" placeholder="support@example.com (sample)" />
          <OutlinedInput {...field("website")} label="Website URL" type="url" />
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-4 border-t border-navy/10 pt-5 text-sm font-semibold">
        <button type="button" onClick={() => setDraft({})} className="flex cursor-pointer items-center gap-2 hover:underline">
          <RotateCcw size={15} /> Restore defaults
        </button>
        <button type="submit" disabled className="ml-auto flex cursor-not-allowed items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-white opacity-50">
          <Save size={16} /> Save changes
        </button>
      </div>
    </form>
  );
}
