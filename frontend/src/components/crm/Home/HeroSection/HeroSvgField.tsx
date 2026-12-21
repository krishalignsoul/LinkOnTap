"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { OutlinedInput, OutlinedTextarea } from "@/components/common/FloatingInput/FloatingInput";
import { ASSETS } from "@/constants/assets";

const original = ASSETS.icons.heroScanner;
const maxBytes = 2 * 1024 * 1024;

export default function HeroSvgField() {
  const [markup, setMarkup] = useState("");
  const [preview, setPreview] = useState<string>(original);
  const [error, setError] = useState("");
  const request = useRef(0);

  function update(text: string) {
    request.current++;
    setMarkup(text);
    setError("");
    setPreview(original);
    if (!text.trim()) return;
    if (new Blob([text]).size > maxBytes) {
      setError("Use an SVG smaller than 2 MB.");
      return;
    }

    const xml = new DOMParser().parseFromString(text, "image/svg+xml");
    const root = xml.documentElement;
    if (root.localName !== "svg" || xml.querySelector("parsererror")) {
      setError("Enter a complete, valid <svg> tag.");
      return;
    }
    if (!root.hasAttribute("xmlns")) root.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    // Keep imported markup in an image, outside the page DOM.
    setPreview("data:image/svg+xml;charset=utf-8," + encodeURIComponent(root.outerHTML));
  }

  async function load(file?: File) {
    const id = ++request.current;
    try {
      if (file && file.size > maxBytes) {
        setError("Use an SVG smaller than 2 MB.");
        return;
      }
      let text;
      if (file) {
        text = await file.text();
      } else {
        const response = await fetch(original);
        if (!response.ok) throw new Error();
        text = await response.text();
      }
      if (id === request.current) update(text);
    } catch {
      if (id === request.current) setError("Couldn’t read the SVG. Try again or paste the markup.");
    }
  }

  return (
    <fieldset className="min-w-0 border-t border-navy/10 pt-5">
      <legend className="pr-3 font-semibold text-navy">Hero illustration</legend>
      <div className="grid gap-5 sm:grid-cols-[1fr_12rem]">
        <div className="min-w-0 space-y-4">
          <OutlinedInput
            id="hero-svg-file"
            label="Import SVG file (up to 2 MB)"
            type="file"
            accept=".svg,image/svg+xml"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void load(file);
            }}
          />
          <OutlinedTextarea
            id="hero-svg-code"
            label="SVG markup"
            placeholder="Paste an <svg>…</svg> tag"
            rows={4}
            spellCheck={false}
            value={markup}
            onChange={(event) => update(event.target.value)}
            aria-invalid={!!error}
            aria-describedby="hero-svg-error"
          />
          <p id="hero-svg-error" role="alert" className="text-sm text-red-700 empty:hidden">{error}</p>
          <button type="button" onClick={() => load()} className="cursor-pointer text-sm font-semibold text-navy underline underline-offset-4">
            Load original SVG markup
          </button>
        </div>
        <figure className="flex flex-col items-center justify-center gap-2 rounded-xl border border-navy/10 bg-paper p-3">
          <Image
            unoptimized
            src={preview}
            alt="Hero illustration preview"
            width={154}
            height={200}
            className="h-48 w-full object-contain"
            onError={() => {
              if (preview !== original) setPreview(original);
              setError("This illustration couldn’t be displayed.");
            }}
          />
          <figcaption className="text-xs text-ink/75">
            {preview === original ? "Original illustration" : "SVG preview"}
          </figcaption>
        </figure>
      </div>
    </fieldset>
  );
}
