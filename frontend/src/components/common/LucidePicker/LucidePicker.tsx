"use client";

import { useEffect, useId, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { OutlinedInput } from "@/components/common/FloatingInput/FloatingInput";

export type IconChoice = { name: string; Icon: LucideIcon };

const pageSize = 24;

export default function LucidePicker({ value, onChange }: {
  value: IconChoice | null;
  onChange: (choice: IconChoice) => void;
}) {
  const searchId = useId();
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
        id={searchId}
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
          {!choices ? "Loading icons…" : choices.length ? "No matching icons." : "Couldn’t load icons. Reopen the picker to retry."}
        </p>
      )}
    </fieldset>
  );
}
