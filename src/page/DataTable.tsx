import { useTable } from "@tanstack/react-table"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { RowData } from "@tanstack/react-table"

import { dataTableFeatures } from "./Data"
import { cn } from "@/lib/Utils"
import { Button } from "@/components/ui/Button"
import { Skeleton } from "@/components/ui/Skeleton"
import type { DataTableProps } from "@/types/DataTable"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"

export function DataTable<TData extends RowData>({
  columns,
  data,
  getRowClassName,
}: DataTableProps<TData>) {

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 5 },
    },
  })

  const pagination = table.state.pagination
  const rowCount = table.getRowCount()
  const firstRow = rowCount === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1
  const lastRow = Math.min(firstRow + pagination.pageSize - 1, rowCount)

  return (
    <div className="overflow-hidden rounded-2xl border border-dashboard-border bg-white shadow-sm">

      <Table className="text-left">
        <TableHeader className="bg-header-surface/70 [&_tr]:bg-header-surface/70">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="h-14 px-5 text-sm font-semibold text-dashboard-muted">
                  {header.isPlaceholder
                    ? null
                    : <table.FlexRender header={header} />}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className={cn("border-dashboard-border hover:bg-dashboard-hover", getRowClassName?.(row.original))}>
                {row.getAllCells().map((cell) => (
                  <TableCell key={cell.id} className="px-5 py-4 text-left text-dashboard-title">
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-dashboard-muted"
              >
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex flex-col gap-3 border-t border-dashboard-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-dashboard-muted">
          Showing {firstRow} to {lastRow} of {rowCount} tasks
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Previous page"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft />
          </Button>
          <span className="min-w-24 text-center text-sm font-medium text-dashboard-title">
            Page {pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Next page"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>

    </div>
  )
}

export function TaskTableSkeleton() {
  return (
    <div aria-label="Loading tasks" aria-busy="true" className="overflow-hidden rounded-2xl border border-dashboard-border bg-white shadow-sm">
      <div className="grid grid-cols-[1.25fr_1.5fr_repeat(3,minmax(7rem,1fr))_5rem] gap-5 bg-header-surface/70 px-5 py-5">
        {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-4 w-full" />)}
      </div>
      <div className="space-y-5 px-5 py-5">
        {Array.from({ length: 5 }, (_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-[1.25fr_1.5fr_repeat(3,minmax(7rem,1fr))_5rem] items-center gap-5">
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-12" />
          </div>
        ))}
      </div>
    </div>
  )
}
