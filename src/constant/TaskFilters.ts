import type { SelectOption } from "@/types/Select"
import type { TaskPriority } from "@/types/Task"

export const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In progress" },
  { value: "review", label: "Review" },
  { value: "completed", label: "Completed" },
] satisfies SelectOption[]

export const priorityOptions = [
  { value: "all", label: "All priorities" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
] satisfies SelectOption[]

export const sortOptions = [
  { value: "due-date", label: "Sort: due date" },
  { value: "priority", label: "Sort: priority" },
  { value: "created-date", label: "Sort: created date" },
  { value: "title", label: "Sort: title" },
] satisfies SelectOption[]

export const taskFilterControls = [
  {
    key: "status",
    ariaLabel: "Filter by status",
    options: statusOptions,
    className: "w-[175px]",
  },
  {
    key: "priority",
    ariaLabel: "Filter by priority",
    options: priorityOptions,
    className: "w-[185px]",
  },
  {
    key: "sort",
    ariaLabel: "Sort tasks",
    options: sortOptions,
    className: "w-[200px]",
  },
] as const

export type TaskFilterControlKey = (typeof taskFilterControls)[number]["key"]

export const priorityRank: Record<TaskPriority, number> = {
  low: 1,
  medium: 2,
  high: 3,
  urgent: 4,
}
