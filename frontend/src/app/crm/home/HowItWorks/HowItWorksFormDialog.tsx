"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { X } from "lucide-react";
import { OutlinedInput, OutlinedTextarea } from "@/components/Input/FloatingInput";
import type { howItWorks } from "@/content/LandingPanel/Home/howItWorks";
import { demo } from "@/content/LandingPanel/Home/hero";
import { cardPreviewUrl, contact } from "@/content/LandingPanel/Home/liveDemo";
import { useSiteOrigin } from "@/app/LandingPanel/home/OfficialCard";

export const previewTypes = ["Card scanner", "Share card", "New contact"] as const;
type PreviewType = (typeof previewTypes)[number];

function previewDefaults(origin: string) {
  return {
    "Card scanner": {
      "Status text": "Card details captured",
      Name: demo.name,
      Role: demo.role,
      Company: demo.company,
      Email: demo.email,
      "Business button": "Business",
      "Personal button": "Personal",
    },
    "Share card": {
      "Card URL": cardPreviewUrl(origin),
      "QR code title": contact.name,
      "Copy button": "Copy link",
      "Success message": "Copied",
      "Fallback message": "Select the link above to copy",
    },
    "New contact": {
      Initials: "LT",
      Name: contact.name,
      Role: contact.role,
      Website: contact.website || origin,
      Email: contact.email || "",
      "Save button": contact.save,
    },
  };
}

export type Step = (typeof howItWorks.steps)[number] & {
  previewType: PreviewType;
  preview?: Record<string, string>;
};

function StepPreview({ step }: { step: Step }) {
  const origin = useSiteOrigin();
  const [personal, setPersonal] = useState(false);
  const data: Record<string, string> = step.preview ?? previewDefaults(origin)[step.previewType];
  const url = data["Card URL"]?.trim();

  return (
    <div className="min-w-0 space-y-3 rounded-2xl border border-navy/10 bg-white p-4 text-body text-navy wrap-anywhere shadow-xs">
      <div className="flex items-center gap-1 text-caption text-ink/70">
        {[1, 2, 3].map((n) => <span key={n} className="size-2 shrink-0 rounded-full bg-ink/15" />)}
        <span className="ml-2">{step.window}</span>
      </div>
      {step.previewType === "Card scanner" ? (
        <>
          <div className="flex justify-between gap-2 rounded-full bg-paper px-4 py-2">
            {data["Status text"]}<span aria-hidden="true">✓</span>
          </div>
          <div className="rounded-xl bg-ivory p-4">
            <div className="relative mx-auto max-w-xs overflow-hidden rounded-xl bg-navy p-5 text-white">
              <span className="absolute -top-12 -right-10 size-24 rounded-full bg-sky" />
              <strong className="relative block pr-9 text-h2">{data.Name}</strong>
              <p className="relative">{personal ? data["Personal button"] : [data.Role, data.Company].filter(Boolean).join(" · ")}</p>
              <p className="mt-6">{data.Email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Business button", "Personal button"].map((key, index) => (
              <button key={key} type="button" aria-pressed={personal === (index === 1)}
                onClick={() => setPersonal(index === 1)}
                className="cursor-pointer rounded-full bg-paper px-3 py-2 text-caption font-semibold aria-pressed:bg-navy aria-pressed:text-white">
                {data[key]}
              </button>
            ))}
          </div>
        </>
      ) : step.previewType === "Share card" ? (
        <div className="grid justify-items-center gap-3 text-center">
          <span>{url}</span>
          {url && url.length <= 2000 ? (
            <QRCodeSVG value={url} title={data["QR code title"]} size={144} marginSize={4} />
          ) : (
            <span>Enter a card URL of up to 2,000 characters.</span>
          )}
          <span className="rounded-full bg-paper px-4 py-2">{data["Copy button"]}</span>
        </div>
      ) : (
        <div className="grid justify-items-center gap-2 text-center">
          <span className="rounded-full bg-navy p-4 font-bold text-white">{data.Initials}</span>
          <strong>{data.Name}</strong>
          <span>{data.Role}</span>
          <span>{data.Website}</span>
          <span>{data.Email}</span>
          <span className="rounded-full bg-paper px-4 py-2">{data["Save button"]}</span>
        </div>
      )}
    </div>
  );
}

export function PreviewDetails({ step }: { step: Step }) {
  const origin = useSiteOrigin();
  const values = step.preview ?? previewDefaults(origin)[step.previewType];
  return (
    <div className="space-y-3">
      <StepPreview step={step} />
      {step.previewType === "Share card" && Object.entries(values).filter(([key]) => key !== "Card URL" && key !== "Copy button").map(([key, value]) => (
        <p key={key}><strong>{key}</strong> {value}</p>
      ))}
    </div>
  );
}

interface Props {
  step?: Step;
  onSave: (step: Step) => void;
  onClose: () => void;
}

export default function HowItWorksFormDialog({ step, onSave, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState(step?.title ?? "");
  const [description, setDescription] = useState(step?.description ?? "");
  const [windowLabel, setWindowLabel] = useState(step?.window ?? "");

  const origin = useSiteOrigin();
  const [previewType, setPreviewType] = useState<PreviewType>(step?.previewType ?? "Card scanner");
  const [drafts, setDrafts] = useState<Partial<Record<PreviewType, Record<string, string>>>>(
    step?.preview ? { [step.previewType]: step.preview } : {}
  );
  const preview: Record<string, string> = drafts[previewType] ?? previewDefaults(origin)[previewType];
  const current = { title, description, window: windowLabel, previewType, preview };

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const canSave = !!title.trim() && !!description.trim() && !!windowLabel.trim() &&
    Object.entries(preview).every(([key, value]) => (key === "Email" && previewType === "New contact") || value.trim());

  return (
    <dialog
      ref={dialog}
      aria-labelledby="step-form-title"
      onClose={onClose}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-4xl rounded-2xl bg-white p-6 text-navy shadow-xl backdrop:bg-ink/45"
    >
      <form
        method="dialog"
        className="space-y-5"
        onSubmit={(event) => {
          if (!canSave) {
            event.preventDefault();
            return;
          }
          onSave({ ...current, title: title.trim(), description: description.trim(), window: windowLabel.trim() });
        }}
      >
        <div className="flex items-center justify-between">
          <h2 id="step-form-title" className="text-h2 font-bold">{step ? "Edit step" : "Add step"}</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-lg p-2 hover:bg-paper">
            <X size={18} />
          </button>
        </div>
        <div className="grid items-start gap-6 md:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <OutlinedInput
              id="step-title"
              label="Title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <OutlinedTextarea
              id="step-description"
              label="Description"
              rows={3}
              required
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
            <OutlinedInput
              id="step-window"
              label="Preview window label"
              required
              value={windowLabel}
              onChange={(event) => setWindowLabel(event.target.value)}
            />
            <fieldset className="space-y-3 border-t border-navy/10 pt-4">
              <legend className="pr-2 font-semibold">Preview content</legend>
              <div className="flex flex-wrap gap-2">
                {previewTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={type === previewType}
                    className="cursor-pointer rounded-lg border border-navy/15 px-3 py-2 text-caption font-semibold aria-pressed:bg-navy aria-pressed:text-white"
                    onClick={() => {
                      if (!windowLabel.trim() || windowLabel === previewType) setWindowLabel(type);
                      setPreviewType(type);
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {Object.entries(preview).map(([key, value]) => (
                <OutlinedInput
                  key={key}
                  id={`step-preview-${key.replaceAll(" ", "-")}`}
                  label={key}
                  type={key === "Email" ? "email" : "text"}
                  inputMode={key === "Card URL" || key === "Website" ? "url" : undefined}
                  maxLength={key === "Card URL" ? 2000 : undefined}
                  required={key !== "Email" || previewType !== "New contact"}
                  value={value}
                  onChange={(event) => {
                    const next = event.target.value;
                    setDrafts({ ...drafts, [previewType]: { ...preview, [key]: next } });
                  }}
                />
              ))}
            </fieldset>
          </div>
          <div className="min-w-0 md:sticky md:top-0">
            <h3 className="mb-3 text-h3 font-semibold">Live preview</h3>
            <StepPreview key={previewType} step={current} />
          </div>
        </div>
        <p className="text-caption text-ink/75">Changes appear only in this table and reset on refresh.</p>
        <div className="flex justify-end gap-3 border-t border-navy/10 pt-4 text-button font-semibold">
          <button type="button" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-xl px-4 py-2 hover:bg-paper">
            Cancel
          </button>
          <button type="submit" disabled={!canSave} className="cursor-pointer rounded-xl bg-navy px-4 py-2.5 text-white disabled:cursor-not-allowed disabled:opacity-50">
            {step ? "Save changes" : "Add Step"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
