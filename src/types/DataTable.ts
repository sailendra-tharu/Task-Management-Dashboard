import type { ColumnDef, RowData } from "@tanstack/react-table"

import type { dataTableFeatures } from "@/page/Data"

export interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<typeof dataTableFeatures, TData, unknown>[]
  data: TData[]
  getRowClassName?: (row: TData) => string
  emptyTitle?: string
  emptyDescription?: string
  onCreate?: () => void
}
