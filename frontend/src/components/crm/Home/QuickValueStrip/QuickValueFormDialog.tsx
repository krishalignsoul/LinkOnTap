"use client";

import { useEffect, useRef, useState } from "react";
import { X, type LucideIcon } from "lucide-react";
import { OutlinedInput } from "@/components/common/FloatingInput/FloatingInput";

type IconChoice = { name: string; Icon: LucideIcon };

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

const pageSize = 24;

function LucidePicker({ value, onChange }: {
  value: IconChoice | null;
  onChange: (choice: IconChoice) => void;
}) {
  const [choices, setChoices] = useState<IconChoice[] | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  useEffect(() => {
    import("lucide-react").then(({ icons }) => {
      setChoices(Object.entries(icons).map(([name, Icon]) => ({ name, Icon })));
    }).catch(() => setChoices([]));
  }, []);

  const search = query.replace(/[ _-]/g, "").toLowerCase();
  const matches = choices?.filter(({ name }) => name.toLowerCase().includes(search)) ?? [];
  const start = page * pageSize;

  return (
    <fieldset className="min-w-0 space-y-3">
      <legend className="mb-2 flex items-center gap-2 text-sm font-semibold">
        Icon
        {value && <><value.Icon size={18} /> {value.name}</>}
      </legend>
      <OutlinedInput
        id="benefit-icon-search"
        label="Search Lucide icons"
        type="search"
        placeholder="Search by name, e.g. credit card"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(0);
        }}
      />
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
        {matches.slice(start, start + pageSize).map((choice) => (
          <button
            type="button"
            key={choice.name}
            title={choice.name}
            aria-label={choice.name}
            aria-pressed={choice.name === value?.name}
            onClick={() => onChange(choice)}
            className="grid aspect-square cursor-pointer place-items-center rounded-lg border border-navy/15 hover:bg-paper aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
          >
            <choice.Icon size={20} aria-hidden="true" />
          </button>
        ))}
      </div>
      {matches.length ? (
        <div className="flex items-center justify-between text-xs">
          <button type="button" className="cursor-pointer font-semibold disabled:opacity-40" disabled={!page} onClick={() => setPage(page - 1)}>Previous</button>
          <span aria-live="polite">{start + 1}–{Math.min(start + pageSize, matches.length)} of {matches.length}</span>
          <button type="button" className="cursor-pointer font-semibold disabled:opacity-40" disabled={start + pageSize >= matches.length} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      ) : (
        <p role="status" className="text-sm">
          {!choices ? "Loading icons…" : choices.length ? "No matching icons." : "Couldn’t load icons. Reopen the dialog to retry."}
        </p>
      )}
    </fieldset>
  );
}
