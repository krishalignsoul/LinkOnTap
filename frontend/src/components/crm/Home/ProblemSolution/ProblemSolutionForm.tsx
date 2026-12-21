"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { RotateCcw, Save } from "lucide-react";
import { OutlinedInput, OutlinedTextarea } from "@/components/common/FloatingInput/FloatingInput";
import { ASSETS } from "@/constants/assets";
import { problemSolution } from "@/content/LandingPanel/Home/problemSolution";

const imageTypes = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

function ItemImage({ name, label }: { name: string; label: string }) {
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [inputKey, setInputKey] = useState(0);

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function clearImage(message = "") {
    setPreview("");
    setError(message);
    setInputKey((key) => key + 1);
  }

  return (
    <div className="space-y-2">
      <OutlinedInput
        key={inputKey}
        id={name}
        name={name}
        type="file"
        label={`${label} image`}
        accept={imageTypes.join(",")}
        aria-describedby={`${name}-hint`}
        aria-invalid={!!error}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return clearImage();
          if (!imageTypes.includes(file.type)) {
            return clearImage("Choose a PNG, JPEG, WebP or SVG image.");
          }
          setError("");
          setPreview(URL.createObjectURL(file));
        }}
      />
      <p id={`${name}-hint`} aria-live="polite" className={error ? "text-xs text-red-700" : "text-xs text-ink/70"}>
        {error || "PNG, JPEG, WebP or SVG"}
      </p>
      {preview && (
        <div className="flex items-center gap-3">
          <Image
            key={preview}
            src={preview}
            alt={`${label} image preview`}
            width={64}
            height={64}
            unoptimized
            className="size-16 rounded-xl border border-navy/10 object-contain p-1"
            onError={() => clearImage("Couldn’t display this image. Choose another file.")}
          />
          <button
            type="button"
            className="cursor-pointer text-sm font-semibold text-red-700 hover:underline"
            onClick={() => clearImage()}
          >
            Remove image
          </button>
        </div>
      )}
    </div>
  );
}

function ComparisonFields({ side }: { side: "before" | "after" }) {
  const card = problemSolution[side];
  const heading = side === "before" ? "Problem" : "Solution";

  return (
    <fieldset className="min-w-0 space-y-5 rounded-2xl border border-navy/10 p-4 sm:p-5">
      <legend className="px-2 font-semibold text-navy">{heading}</legend>
      <OutlinedInput
        id={`${side}-title`}
        name={`${side}.title`}
        label="Card title"
        defaultValue={card.title}
        required
      />
      {card.items.map(([, text], index) => {
        const id = `${side}-${index}`;
        return (
          <div key={id} className="space-y-3 border-t border-navy/10 pt-4">
            <OutlinedTextarea
              id={`${id}-text`}
              name={`${side}.items.${index}.text`}
              label={`${heading} ${index + 1}`}
              defaultValue={text}
              rows={3}
              required
            />
            <ItemImage
              name={`${side}.items.${index}.image`}
              label={`${heading} ${index + 1}`}
            />
          </div>
        );
      })}
    </fieldset>
  );
}

export default function ProblemSolutionForm() {
  const [resetKey, setResetKey] = useState(0);
  const [banner, setBanner] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (banner) return () => URL.revokeObjectURL(banner);
  }, [banner]);

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => event.preventDefault()}
      onReset={() => {
        setResetKey((key) => key + 1);
        setBanner("");
        setError("");
      }}
    >
      <div>
        <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
          Edit problem and solution
        </h2>
        <p className="mt-1 text-sm text-ink/70">Edits are temporary and won’t affect the landing page.</p>
      </div>
      <OutlinedInput
        id="comparison-eyebrow"
        name="eyebrow"
        label="Eyebrow text"
        defaultValue={problemSolution.eyebrow}
      />
      {problemSolution.headline.map((line, index) => (
        <OutlinedInput
          key={index}
          id={`comparison-headline-${index}`}
          name={`headline.${index}`}
          label={`Headline line ${index + 1}`}
          defaultValue={line}
          required
        />
      ))}
      <div key={resetKey} className="grid gap-6 xl:grid-cols-2">
        <ComparisonFields side="before" />
        <ComparisonFields side="after" />
      </div>
      <div className="grid items-center gap-4 sm:grid-cols-[1fr_14rem]">
        <div className="min-w-0">
          <OutlinedInput
            type="file"
            id="comparison-banner"
            name="banner"
            label="Background banner (PNG, JPEG or WebP)"
            accept="image/png,image/jpeg,image/webp"
            aria-describedby="banner-error"
            onChange={(event) => {
              const file = event.target.files?.[0];
              setError("");
              setBanner(file ? URL.createObjectURL(file) : "");
            }}
          />
          <p id="banner-error" role="alert" className="mt-2 text-sm text-red-700 empty:hidden">{error}</p>
        </div>
        <Image
          src={banner || ASSETS.images.problemSolutionBanner}
          alt="Problem and solution banner preview"
          width={224}
          height={112}
          unoptimized
          className="h-28 w-full rounded-xl border border-navy/10 object-cover"
          onError={() => setError("Couldn’t display the banner. Choose another image.")}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t border-navy/10 pt-5 text-sm font-semibold">
        <button type="reset" className="flex cursor-pointer items-center gap-2 hover:underline">
          <RotateCcw size={15} /> Restore defaults
        </button>
        <button type="submit" disabled className="ml-auto flex cursor-not-allowed items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-white opacity-50">
          <Save size={16} /> Save changes
        </button>
      </div>
    </form>
  );
}
