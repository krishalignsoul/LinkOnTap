"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import DeleteConfirmationDialog from "@/components/common/DeleteConfirmationDialog/DeleteConfirmationDialog";
import ViewDataDialog from "@/components/common/ViewDataDialog/ViewDataDialog";
import TableActionMenu from "@/components/common/TableActionMenu/TableActionMenu";
import Table, { type TableColumn } from "@/components/common/Table/Table";
import { howItWorks } from "@/content/LandingPanel/Home/howItWorks";
import HowItWorksFormDialog, { PreviewDetails, previewTypes, type Step } from "./HowItWorksFormDialog";

type Row = Step & { id: string };

const initialRows: Row[] = howItWorks.steps.map((step, index) => ({
  ...step,
  previewType: previewTypes[index] ?? "Card scanner",
  id: `original-${index}`,
}));

const columns: readonly TableColumn<Row>[] = [
  {
    key: "order",
    header: "#",
    className: "w-14 text-ink/60 tabular-nums",
    render: (_, index) => index + 1,
  },
  {
    key: "title",
    header: "Title",
    className: "font-semibold text-navy wrap-anywhere",
    render: ({ title }) => title,
  },
  {
    key: "description",
    header: "Description",
    className: "text-ink/85 wrap-anywhere",
    render: ({ description }) => description,
  },
  {
    key: "window",
    header: "Preview window",
    className: "text-ink/85 wrap-anywhere",
    render: (row) => row.window,
  },
];

export default function HowItWorksTable() {
  const [rows, setRows] = useState(initialRows);
  const nextId = useRef(1);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [viewing, setViewing] = useState<Row | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Row | null>(null);

  const actions: TableColumn<Row> = {
    key: "action",
    header: "Action",
    align: "center",
    className: "w-24",
    render: (row) => (
      <TableActionMenu
        label={row.title}
        onView={() => setViewing(row)}
        onEdit={() => setEditing(row)}
        onDelete={() => setPendingDelete(row)}
      />
    ),
  };

  return (
    <>
      <Table
        title={howItWorks.title}
        headerAction={
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setEditing("new")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy/90"
          >
            <Plus size={16} aria-hidden="true" /> Add Step
          </button>
        }
        columns={[...columns, actions]}
        minWidthClass="min-w-[760px]"
        data={rows}
        rowKey={(row) => row.id}
      />
      {editing && (
        <HowItWorksFormDialog
          step={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
          onSave={(step) => {
            if (editing === "new") {
              const id = `step-${nextId.current++}`;
              setRows((current) => [...current, { id, ...step }]);
            } else {
              setRows((current) =>
                current.map((row) => row.id === editing.id ? { ...row, ...step } : row)
              );
            }
          }}
        />
      )}
      {viewing && (
        <ViewDataDialog
          title="Step details"
          fields={{
            "#": rows.indexOf(viewing) + 1,
            Title: viewing.title,
            Description: viewing.description,
            "Preview window": viewing.window,
            "Preview content": <PreviewDetails step={viewing} />,
          }}
          onAdd={() => setEditing("new")}
          onClose={() => setViewing(null)}
        />
      )}
      {pendingDelete && (
        <DeleteConfirmationDialog
          title="Delete step?"
          onClose={() => setPendingDelete(null)}
          onConfirm={() =>
            setRows((current) => current.filter((row) => row.id !== pendingDelete.id))
          }
        >
          Remove <strong>“{pendingDelete.title}”</strong> from this table?
          This only affects the current table. The landing page won’t change.
        </DeleteConfirmationDialog>
      )}
    </>
  );
}
