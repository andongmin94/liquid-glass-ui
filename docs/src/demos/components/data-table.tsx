"use client";

import { useId, useMemo, useState } from "react";
import * as TanStack from "@tanstack/react-table";
import { Badge } from "@liquid-glass/registry/components/badge";
import {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
} from "@liquid-glass/registry/components/data-table";
import { Input } from "@liquid-glass/registry/components/input";

type Deployment = {
  id: string;
  release: string;
  environment: "Production" | "Preview";
  result: "Passed" | "Failed";
  seconds: number;
};

const deployments: Deployment[] = [
  { id: "api-42", release: "Atlas API", environment: "Production", result: "Passed", seconds: 48 },
  {
    id: "site-15",
    release: "Marketing site",
    environment: "Preview",
    result: "Passed",
    seconds: 29,
  },
  {
    id: "jobs-63",
    release: "Billing worker",
    environment: "Production",
    result: "Failed",
    seconds: 76,
  },
  {
    id: "docs-18",
    release: "Docs portal",
    environment: "Production",
    result: "Passed",
    seconds: 44,
  },
  {
    id: "mobile-12",
    release: "Mobile gateway",
    environment: "Preview",
    result: "Failed",
    seconds: 58,
  },
  {
    id: "assets-39",
    release: "Asset pipeline",
    environment: "Preview",
    result: "Passed",
    seconds: 18,
  },
];

const features = TanStack.tableFeatures({
  rowSortingFeature: TanStack.rowSortingFeature,
  rowPaginationFeature: TanStack.rowPaginationFeature,
  columnVisibilityFeature: TanStack.columnVisibilityFeature,
  rowSelectionFeature: TanStack.rowSelectionFeature,
  sortedRowModel: TanStack.createSortedRowModel(),
  paginatedRowModel: TanStack.createPaginatedRowModel(),
  sortFns: { alphanumeric: TanStack.sortFn_alphanumeric },
});

const columns: TanStack.ColumnDef<typeof features, Deployment>[] = [
  {
    accessorKey: "release",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Release" />,
    cell: ({ row }) => (
      <div>
        <strong className="block font-semibold">{row.original.release}</strong>
        <span className="text-xs text-[var(--lg-muted)]">{row.original.environment}</span>
      </div>
    ),
  },
  {
    accessorKey: "result",
    enableSorting: false,
    header: "Result",
    cell: ({ row }) => (
      <Badge variant={row.original.result === "Failed" ? "destructive" : "primary"}>
        {row.original.result}
      </Badge>
    ),
  },
  {
    accessorKey: "seconds",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Time" />,
    cell: ({ row }) => <span className="whitespace-nowrap">{row.original.seconds} s</span>,
  },
];

export default function DataTableDemo() {
  const filterId = useId();
  const [query, setQuery] = useState("");
  const data = useMemo(() => {
    const term = query.trim().toLowerCase();
    return deployments.filter((row) =>
      `${row.release} ${row.environment} ${row.result}`.toLowerCase().includes(term),
    );
  }, [query]);
  const table = TanStack.useTable({
    features,
    data,
    columns,
    getRowId: (row) => row.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 3 } },
  });

  return (
    <div
      data-lq=""
      className="grid w-full max-w-lg min-w-0 gap-4 rounded-[calc(var(--lg-radius)+6px)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] p-3 [box-shadow:var(--lq-control-shadow)] sm:p-4"
    >
      <h3 className="m-0 text-base font-semibold">Release history</h3>
      <DataTable table={table} caption="Recent deployments" emptyMessage="No matching deployments.">
        <div className="grid gap-1.5">
          <label htmlFor={filterId} className="text-sm font-medium">
            Filter deployments
          </label>
          <Input
            id={filterId}
            type="search"
            value={query}
            placeholder="Release, environment or result"
            className="text-base sm:text-sm"
            onChange={(event) => {
              setQuery(event.target.value);
              table.setPageIndex(0);
            }}
          />
        </div>
      </DataTable>
      <DataTablePagination table={table} pageSizes={[3, 6]} />
    </div>
  );
}
