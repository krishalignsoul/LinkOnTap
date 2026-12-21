"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { OutlinedInput } from "@/components/common/FloatingInput/FloatingInput";
import LucidePicker, { type IconChoice } from "@/components/common/LucidePicker/LucidePicker";

export type Benefit = {
  icon: IconChoice;
  label: string;
};

interface Props {
  benefit?: Benefit;
  onSave: (value: Benefit) => void;
  onClose: () => void;
}

export default function QuickValueFormDialog({ benefit, onSave, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [label, setLabel] = useState(benefit?.label ?? "");
  const [icon, setIcon] = useState(benefit?.icon ?? null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="benefit-form-title"
      onClose={onClose}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white p-6 text-navy shadow-xl backdrop:bg-ink/45"
    >
      <form
        method="dialog"
        className="space-y-6"
        onSubmit={(event) => {
          if (!label.trim() || !icon) {
            event.preventDefault();
            return;
          }
          onSave({ icon, label: label.trim() });
        }}
      >
        <div className="flex items-center justify-between">
          <h2 id="benefit-form-title" className="text-xl font-bold">{benefit ? "Edit benefit" : "Add benefit"}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="cursor-pointer rounded-lg p-2 hover:bg-paper"
          >
            <X size={18} />
          </button>
        </div>
        <OutlinedInput
          id="benefit-label"
          label="Label"
          required
          value={label}
          onChange={(event) => setLabel(event.target.value)}
        />
        <LucidePicker value={icon} onChange={setIcon} />
        <p className="text-xs text-ink/75">Changes apply only to this table and reset on refresh.</p>
        <div className="flex justify-end gap-3 border-t border-navy/10 pt-4 text-sm font-semibold">
          <button type="button" onClick={() => dialog.current?.close()} className="cursor-pointer rounded-xl px-4 py-2 hover:bg-paper">
            Cancel
          </button>
          <button type="submit" disabled={!label.trim() || !icon} className="cursor-pointer rounded-xl bg-navy px-4 py-2.5 text-white disabled:cursor-not-allowed disabled:opacity-50">
            {benefit ? "Save changes" : "Add Data"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
