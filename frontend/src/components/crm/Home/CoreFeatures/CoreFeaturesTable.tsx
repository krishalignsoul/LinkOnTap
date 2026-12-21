"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import DeleteConfirmationDialog from "@/components/common/DeleteConfirmationDialog/DeleteConfirmationDialog";
import ViewDataDialog from "@/components/common/ViewDataDialog/ViewDataDialog";
import TableActionMenu from "@/components/common/TableActionMenu/TableActionMenu";
import Table, { type TableColumn } from "@/components/common/Table/Table";
import { ASSETS } from "@/constants/assets";
import { features } from "@/content/LandingPanel/Home/coreFeatures";
import CoreFeatureFormDialog, { type CoreFeature } from "./CoreFeatureFormDialog";

type Row = CoreFeature & { id: string };

const initialRows: Row[] = [
  { id: "scan", ...features.scan, image: ASSETS.icons.coreScan },
  { id: "organise", ...features.organise, image: ASSETS.icons.coreOrganise },
  { id: "share", ...features.share, image: ASSETS.icons.coreShare },
];

const columns: readonly TableColumn<Row>[] = [
  {
    key: "order",
    header: "#",
    className: "w-14 text-ink/60 tabular-nums",
    render: (_, index) => index + 1,
  },
  {
    key: "image",
    header: "Image",
    align: "center",
    className: "w-32",
    render: ({ image }) => (
      <Image
        src={image}
        alt=""
        width={96}
        height={64}
        unoptimized
        className="h-16 w-24 rounded-xl bg-paper object-contain"
      />
    ),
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
];

export default function CoreFeaturesTable() {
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
        title={features.heading}
        headerAction={
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setEditing("new")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy/90"
          >
            <Plus size={16} aria-hidden="true" /> Add Features
          </button>
        }
        columns={[...columns, actions]}
        data={rows}
        rowKey={(row) => row.id}
      />
      {editing && (
        <CoreFeatureFormDialog
          feature={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
          onSave={(feature) => {
            if (editing === "new") {
              const id = `feature-${nextId.current++}`;
              setRows((current) => [...current, { id, ...feature }]);
            } else {
              setRows((current) =>
                current.map((row) => row.id === editing.id ? { ...row, ...feature } : row)
              );
            }
          }}
        />
      )}
      {viewing && (
        <ViewDataDialog
          title="Feature details"
          fields={{
            "#": rows.indexOf(viewing) + 1,
            Title: viewing.title,
            Description: viewing.description,
            Image: (
              <Image src={viewing.image} alt={viewing.title} width={400} height={200}
                unoptimized className="h-48 w-full rounded-xl bg-paper object-contain" />
            ),
          }}
          onAdd={() => setEditing("new")}
          onClose={() => setViewing(null)}
        />
      )}
      {pendingDelete && (
        <DeleteConfirmationDialog
          title="Delete feature?"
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
