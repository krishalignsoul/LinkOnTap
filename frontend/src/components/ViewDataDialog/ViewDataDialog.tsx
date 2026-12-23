"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Card from "@/components/Card/Card";

interface ViewDataDialogProps {
  title: string;
  fields: Record<string, ReactNode>;
  onAdd: () => void;
  onClose: () => void;
}

export default function ViewDataDialog({ title, fields, onAdd, onClose }: ViewDataDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white p-6 text-left text-navy shadow-xl backdrop:bg-ink/45"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id={titleId} className="text-h2 font-bold">{title}</h2>
        <button type="button" aria-label="Close details" onClick={() => dialog.current?.close()}
          className="cursor-pointer rounded-lg p-2 hover:bg-paper">
          <X size={18} />
        </button>
      </div>
      <dl className="my-5 max-h-[55dvh] space-y-3 overflow-y-auto p-0.5">
        {Object.entries(fields).map(([name, value]) => (
          <Card
            key={name}
            variant="white"
            size="none"
            className="rounded-xl border-navy/15 px-4 py-3 shadow-xs"
          >
            <dt className="mb-1 text-caption font-semibold text-ink/65">{name}</dt>
            <dd className="text-body whitespace-pre-wrap wrap-anywhere">{value}</dd>
          </Card>
        ))}
      </dl>
      <div className="flex justify-end gap-3 border-t border-navy/10 pt-4 text-body font-semibold">
        <button type="button" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-xl px-4 py-2 hover:bg-paper">
          Close
        </button>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            dialog.current?.close();
            onAdd();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-white hover:bg-navy/90"
        >
          <Plus size={16} aria-hidden="true" /> Add Data
        </button>
      </div>
    </dialog>
  );
}
