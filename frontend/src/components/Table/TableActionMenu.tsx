"use client";

import { useId } from "react";
import { EllipsisVertical, Eye, Pencil, Trash2 } from "lucide-react";

interface TableActionMenuProps {
  label: string;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TableActionMenu({ label, onView, onEdit, onDelete }: TableActionMenuProps) {
  const menuId = useId();

  return (
    <>
      <button
        type="button"
        aria-label={`Actions for ${label}`}
        popoverTarget={menuId}
        className="inline-grid size-9 cursor-pointer place-items-center rounded-lg text-navy hover:bg-paper focus-visible:outline-2"
      >
        <EllipsisVertical size={19} aria-hidden="true" />
      </button>
      <div
        id={menuId}
        popover="auto"
        className="fixed inset-auto m-0 w-36 rounded-xl border border-navy/10 bg-white p-1.5 text-left text-body text-navy shadow-lg [position-area:bottom_span-left] [position-try-fallbacks:flip-block]"
      >
        <button
          type="button"
          aria-haspopup="dialog"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={onView}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-paper"
        >
          <Eye size={15} aria-hidden="true" />
          View
        </button>
        <button
          type="button"
          aria-haspopup="dialog"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={onEdit}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-paper"
        >
          <Pencil size={15} aria-hidden="true" />
          Edit
        </button>
        <button
          type="button"
          aria-haspopup="dialog"
          popoverTarget={menuId}
          popoverTargetAction="hide"
          onClick={onDelete}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={15} aria-hidden="true" />
          Delete
        </button>
      </div>
    </>
  );
}
