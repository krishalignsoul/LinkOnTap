import React from "react";
import { cn } from "@/lib/utils";

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  className?: string;
  render: (row: T, index: number) => React.ReactNode;
}

export interface TableProps<T> {
  title?: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  columns: readonly TableColumn<T>[];
  data: readonly T[];
  rowKey: (row: T, index: number) => string;
  emptyMessage?: string;
  minWidthClass?: string;
  className?: string;
}

const alignStyles: Record<NonNullable<TableColumn<unknown>["align"]>, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/** Reusable LinkOnTap data table with responsive horizontal scrolling. */
export function Table<T>({
  title,
  subtitle,
  headerAction,
  columns,
  data,
  rowKey,
  emptyMessage = "No records found.",
  minWidthClass = "min-w-[600px]",
  className,
}: TableProps<T>) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-navy/10 bg-white shadow-xs",
        className
      )}
    >
      {(title || subtitle || headerAction) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 px-5 py-4 sm:px-6">
          <div>
            {title && (
              <h2 className="font-[family-name:var(--font-heading)] text-h2 font-bold tracking-[-0.02em] text-navy">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-caption text-ink/70">{subtitle}</p>
            )}
          </div>
          {headerAction}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className={cn("w-full text-left text-body", minWidthClass)}>
          <thead className="border-b border-navy/10 bg-paper/50 text-h4 uppercase tracking-[0.06em] text-navy/65">
            <tr>
              {columns.map((column, colIndex) => (
                <th
                  key={column.key}
                  className={cn(
                    "py-3 font-semibold",
                    colIndex === 0 ? "pl-5 pr-4 sm:pl-6" : "px-4",
                    colIndex === columns.length - 1 && "pr-5 sm:pr-6",
                    alignStyles[column.align ?? "left"],
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr
                  key={rowKey(row, rowIndex)}
                  className="transition-colors hover:bg-paper/35"
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={column.key}
                      className={cn(
                        "py-3.5",
                        colIndex === 0 ? "pl-5 pr-4 sm:pl-6" : "px-4",
                        colIndex === columns.length - 1 && "pr-5 sm:pr-6",
                        alignStyles[column.align ?? "left"],
                        column.className
                      )}
                    >
                      {column.render(row, rowIndex)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-10 text-center text-body text-ink/65"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Table;
