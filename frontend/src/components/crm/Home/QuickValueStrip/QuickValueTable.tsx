"use client";

import { useRef, useState } from "react";
import { Bookmark, CreditCard, EllipsisVertical, Pencil, Plus, ScanLine, Share2, Trash2 } from "lucide-react";
import DeleteConfirmationDialog from "@/components/common/DeleteConfirmationDialog";
import Table, { type TableColumn } from "@/components/common/Table/Table";
import { benefits } from "@/content/LandingPanel/Home/quickValueStrip";
import QuickValueFormDialog, { type Benefit } from "./QuickValueFormDialog";

function AddDataButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy/90"
    >
      <Plus size={16} aria-hidden="true" /> Add Data
    </button>
  );
}

const initialIcons = {
  scanner: { name: "ScanLine", Icon: ScanLine },
  bookmark: { name: "Bookmark", Icon: Bookmark },
  cards: { name: "CreditCard", Icon: CreditCard },
  share: { name: "Share2", Icon: Share2 },
};

type Row = Benefit & { id: string };

const columns: readonly TableColumn<Row>[] = [
  {
    key: "order",
    header: "#",
    className: "w-14 text-ink/60 tabular-nums",
    render: (_, index) => index + 1,
  },
  {
    key: "icon",
    header: "Icon",
    className: "w-20",
    align: "center",
    render: ({ icon }) => (
      <span className="mx-auto grid size-10 place-items-center rounded-full bg-ivory text-navy">
        <icon.Icon size={22} aria-hidden="true" />
        <span className="sr-only">{icon.name}</span>
      </span>
    ),
  },
  {
    key: "label",
    header: "Label",
    className: "font-semibold text-navy",
    render: ({ label }) => label,
  },
];

export default function QuickValueTable() {
  const [rows, setRows] = useState<Row[]>(() =>
    benefits.map(({ icon, label }) => ({ id: icon, label, icon: initialIcons[icon] }))
  );
  const nextId = useRef(1);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Row | null>(null);

  const actions: TableColumn<Row> = {
    key: "action",
    header: "Action",
    align: "center",
    className: "w-24",
    render: (row) => (
      <>
        <button
          type="button"
          aria-label={`Actions for ${row.label}`}
          popoverTarget={`actions-${row.id}`}
          className="inline-grid size-9 cursor-pointer place-items-center rounded-lg text-navy hover:bg-paper focus-visible:outline-2"
        >
          <EllipsisVertical size={19} aria-hidden="true" />
        </button>
        <div
          id={`actions-${row.id}`}
          popover="auto"
          className="fixed inset-auto m-0 w-36 rounded-xl border border-navy/10 bg-white p-1.5 text-left text-sm text-navy shadow-lg [position-area:bottom_span-left] [position-try-fallbacks:flip-block]"
        >
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.parentElement?.hidePopover();
              setEditing(row);
            }}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-paper"
          >
            <Pencil size={15} aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.parentElement?.hidePopover();
              setPendingDelete(row);
            }}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 size={15} aria-hidden="true" />
            Delete
          </button>
        </div>
      </>
    ),
  };

  return (
    <>
      <Table
        title="Benefits"
        headerAction={<AddDataButton onClick={() => setEditing("new")} />}
        columns={[...columns, actions]}
        data={rows}
        rowKey={(row) => row.id}
        minWidthClass="min-w-full"
      />
      {pendingDelete && (
        <DeleteConfirmationDialog
          title="Delete benefit?"
          onClose={() => setPendingDelete(null)}
          onConfirm={() =>
            setRows((current) => current.filter((row) => row.id !== pendingDelete.id))
          }
        >
          Remove <strong>“{pendingDelete.label}”</strong> from this table?
          This only affects the current table. The landing page won’t change.
        </DeleteConfirmationDialog>
      )}
      {editing && (
        <QuickValueFormDialog
          benefit={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
          onSave={(value) => {
            if (editing === "new") {
              const id = `benefit-${nextId.current++}`;
              setRows((current) => [...current, { id, ...value }]);
            } else {
              setRows((current) =>
                current.map((row) => row.id === editing.id ? { ...row, ...value } : row)
              );
            }
          }}
        />
      )}
    </>
  );
}
