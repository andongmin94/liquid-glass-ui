"use client";

import * as React from "react";
import * as TanStack from "@tanstack/react-table";
import * as DataTable from "../../components/liquid-glass/data-table";

export default function DataTableDemo() {
  type Project = { id: string; project: string; members: number };
  const features = React.useMemo(() => TanStack.tableFeatures({
    rowSortingFeature: TanStack.rowSortingFeature, rowPaginationFeature: TanStack.rowPaginationFeature,
    columnVisibilityFeature: TanStack.columnVisibilityFeature, rowSelectionFeature: TanStack.rowSelectionFeature,
    sortedRowModel: TanStack.createSortedRowModel(), paginatedRowModel: TanStack.createPaginatedRowModel(),
    sortFns: { alphanumeric: TanStack.sortFn_alphanumeric },
  }), []);
  const data = React.useMemo<Project[]>(() => [
    { id: "a", project: "Atlas", members: 12 }, { id: "b", project: "Begonia", members: 4 },
    { id: "c", project: "Cedar", members: 18 }, { id: "d", project: "Dawn", members: 10 },
  ], []);
  const columns = React.useMemo<TanStack.ColumnDef<typeof features, Project>[]>(() => [
    { accessorKey: "project", header: ({ column }) => <DataTable.DataTableColumnHeader column={column} title="Project" /> },
    { accessorKey: "members", header: ({ column }) => <DataTable.DataTableColumnHeader column={column} title="Members" /> },
  ], []);
  const table = TanStack.useTable({ features, data, columns, getRowId: row => row.id, initialState: { pagination: { pageIndex: 0, pageSize: 2 } } });
  return <div className="grid w-full max-w-md gap-3"><DataTable.DataTable table={table} caption="Workspace projects" /><DataTable.DataTablePagination table={table} pageSizes={[2, 4]} /></div>;
}
