import type { ColumnDef } from "@tanstack/react-table"
import { Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

import { dataTableFeatures } from "./data"
import type { Task } from "@/types/task"

const avatarColors = ["bg-violet-100 text-violet-700", "bg-blue-100 text-blue-700", "bg-orange-100 text-orange-700"]

const priorityStyles = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-violet-100 text-violet-700",
  high: "bg-orange-100 text-orange-700",
  urgent: "bg-red-100 text-red-600",
}

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  "in-progress": "bg-emerald-100 text-emerald-700",
  review: "bg-blue-100 text-blue-700",
  completed: "bg-violet-100 text-violet-700",
}

const statusLabels = {
  pending: "Pending",
  "in-progress": "In progress",
  review: "Review",
  completed: "Completed",
}

export const taskColumns: ColumnDef<typeof dataTableFeatures, Task, unknown>[] = [
  {
    id: "select",
    header: () => <Checkbox aria-label="Select all tasks" />,
    cell: ({ row }) => <Checkbox aria-label={`Select ${row.original.title}`} defaultChecked={row.original.selected} />,
  },
  {
    accessorKey: "title",
    header: "Task",
    cell: ({ row }) => (
      <div className="min-w-[230px] py-1">
        <p className="font-semibold text-dashboard-title">{row.original.title}</p>
        <p className="mt-0.5 text-sm text-dashboard-muted">{row.original.description}</p>
      </div>
    ),
  },
  {
    accessorKey: "assignees",
    header: "Assignee",
    cell: ({ row }) => (
      <div className="flex -space-x-2">
        {row.original.assignees.map((initials, index) => (
          <span
            key={`${row.original.id}-${initials}`}
            className={`flex size-9 items-center justify-center rounded-full border-2 border-white text-xs font-semibold ${avatarColors[index % avatarColors.length]}`}
          >
            {initials}
          </span>
        ))}
      </div>
    ),
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => (
      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold capitalize ${priorityStyles[row.original.priority]}`}>
        <span className="size-1.5 rounded-full bg-current" />
        {row.original.priority}
      </span>
    ),
  },
  {
    accessorKey: "dueDate",
    header: "Due date",
    cell: ({ row }) => new Intl.DateTimeFormat("en", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${row.original.dueDate}T00:00:00`)),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${statusStyles[row.original.status]}`}>
        <span className="size-1.5 rounded-full bg-current" />
        {statusLabels[row.original.status]}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Edit ${row.original.title}`}
          className="text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
        >
          <Pencil />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Delete ${row.original.title}`}
          className="text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 />
        </Button>
      </div>
    ),
  },
]
