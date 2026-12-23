"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

interface DeleteConfirmationDialogProps {
  title: string;
  children: ReactNode;
  onConfirm: () => void;
  onClose: () => void;
}

export default function DeleteConfirmationDialog({
  title,
  children,
  onConfirm,
  onClose,
}: DeleteConfirmationDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const deleteDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    deleteDialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={deleteDialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 text-navy shadow-xl backdrop:bg-ink/45"
    >
      <h2 id={titleId} className="text-h2 font-bold">{title}</h2>
      <p id={descriptionId} className="mt-3 text-description leading-6 text-ink/80 wrap-anywhere">
        {children}
      </p>
      <div className="mt-6 flex justify-end gap-3 text-body font-semibold">
        <button
          type="button"
          onClick={() => deleteDialog.current?.close()}
          className="cursor-pointer rounded-xl px-4 py-2 hover:bg-paper"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            deleteDialog.current?.close();
          }}
          className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </dialog>
  );
}
