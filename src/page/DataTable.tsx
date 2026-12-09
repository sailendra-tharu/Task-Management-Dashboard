import { useTable } from "@tanstack/react-table"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { RowData } from "@tanstack/react-table"
import { useEffect } from "react"

import { dataTableFeatures } from "./Data"
import { cn } from "@/lib/Utils"
import { Button } from "@/components/ui/Button"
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
  emptyTitle = "No results",
  emptyDescription = "Try changing your search or filters.",
  onCreate,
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

  useEffect(() => {
    table.setPageIndex(0)
  }, [data, table])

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
                className="h-48 text-center"
              >
                <div className="flex flex-col items-center justify-center gap-2 py-6">
                  <p className="font-semibold text-dashboard-title">{emptyTitle}</p>
                  <p className="text-sm text-dashboard-muted">{emptyDescription}</p>
                  {onCreate && (
                    <Button type="button" onClick={onCreate} className="mt-2 bg-violet-700 text-white hover:bg-violet-800">
                      Create a task
                    </Button>
                  )}
                </div>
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
