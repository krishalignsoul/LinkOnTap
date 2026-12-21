"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { OutlinedInput, OutlinedTextarea } from "@/components/common/FloatingInput/FloatingInput";

export type CoreFeature = {
  title: string;
  description: string;
  image: string;
};

interface Props {
  feature?: CoreFeature;
  onSave: (feature: CoreFeature) => void;
  onClose: () => void;
}

const formats = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

export default function CoreFeatureFormDialog({ feature, onSave, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reader = useRef<FileReader | null>(null);
  const [title, setTitle] = useState(feature?.title ?? "");
  const [description, setDescription] = useState(feature?.description ?? "");
  const [image, setImage] = useState(feature?.image ?? "");
  const [ready, setReady] = useState(!!feature?.image);
  const [error, setError] = useState("");

  useEffect(() => {
    dialog.current?.showModal();
    return () => reader.current?.abort();
  }, []);

  function selectImage(file?: File) {
    reader.current?.abort();
    setError("");
    if (!file) {
      setImage(feature?.image ?? "");
      setReady(!!feature?.image);
      return;
    }
    setReady(false);
    setImage("");
    if (!formats.includes(file.type)) {
      setError("Choose a PNG, JPEG, WebP or SVG file.");
      return;
    }
    const next = new FileReader();
    reader.current = next;
    next.onload = () => setImage(String(next.result));
    next.onerror = () => setError("Couldn’t read this file. Choose another image.");
    next.readAsDataURL(file);
  }

  const canSave = ready && !!title.trim() && !!description.trim();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="feature-form-title"
      onClose={onClose}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white p-6 text-navy shadow-xl backdrop:bg-ink/45"
    >
      <form
        method="dialog"
        className="space-y-5"
        onSubmit={(event) => {
          if (!canSave) {
            event.preventDefault();
            return;
          }
          onSave({ title: title.trim(), description: description.trim(), image });
        }}
      >
        <div className="flex items-center justify-between">
          <h2 id="feature-form-title" className="text-xl font-bold">{feature ? "Edit feature" : "Add feature"}</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-lg p-2 hover:bg-paper">
            <X size={18} />
          </button>
        </div>
        <OutlinedInput
          id="feature-title"
          label="Title"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <OutlinedTextarea
          id="feature-description"
          label="Description"
          rows={3}
          required
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <div className="space-y-2">
          <OutlinedInput
            id="feature-image"
            label="Image (PNG, JPEG, WebP or SVG)"
            type="file"
            required={!feature}
            accept={formats.join(",")}
            aria-invalid={!!error}
            aria-describedby="feature-image-error"
            onChange={(event) => selectImage(event.target.files?.[0])}
          />
          <p id="feature-image-error" role="alert" className="text-sm text-red-700 empty:hidden">{error}</p>
          {image && (
            <Image
              key={image}
              src={image}
              unoptimized
              alt="Feature image preview"
              width={144}
              height={96}
              className="h-24 w-36 rounded-xl bg-paper object-contain"
              onLoad={() => setReady(true)}
              onError={() => {
                setImage("");
                setReady(false);
                setError("Couldn’t display this image. Choose another file.");
              }}
            />
          )}
        </div>
        <p className="text-xs text-ink/75">Changes appear only in this table and reset on refresh.</p>
        <div className="flex justify-end gap-3 border-t border-navy/10 pt-4 text-sm font-semibold">
          <button type="button" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-xl px-4 py-2 hover:bg-paper">
            Cancel
          </button>
          <button type="submit" disabled={!canSave} className="cursor-pointer rounded-xl bg-navy px-4 py-2.5 text-white disabled:cursor-not-allowed disabled:opacity-50">
            {feature ? "Save changes" : "Add Feature"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
