import {
  createPaginatedRowModel,
  rowPaginationFeature,
  tableFeatures,
} from "@tanstack/react-table"
import type { Task } from "@/types/Task"
/** Table features shared by the task columns and table renderer. */
export const dataTableFeatures = tableFeatures({
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
})

export type { Task } from "@/types/Task"

export const tasks: Task[] = [
  { id: "TASK-001", title: "Required high fidelity website design", description: "Wireframes to polished UI", assignees: ["AK", "RM"], status: "pending", priority: "urgent", dueDate: "2026-12-10", createdAt: "2026-11-24" },
  { id: "TASK-002", title: "Initial design of the dashboard", description: "Layout, cards and charts", assignees: ["JT"], status: "in-progress", priority: "low", dueDate: "2026-12-12", createdAt: "2026-11-28" },
  { id: "TASK-003", title: "Implement the design into a website", description: "React, TypeScript and Tailwind", assignees: ["AK", "JT", "RM"], status: "in-progress", priority: "medium", dueDate: "2026-12-15", createdAt: "2026-12-01", selected: true },
  { id: "TASK-004", title: "Create a sign up page design", description: "Form states and validation", assignees: ["RM", "AK"], status: "review", priority: "medium", dueDate: "2026-12-18", createdAt: "2026-12-02" },
  { id: "TASK-005", title: "Website design for profile page", description: "Desktop and mobile layouts", assignees: ["JT"], status: "in-progress", priority: "urgent", dueDate: "2026-12-20", createdAt: "2026-12-03" },
  { id: "TASK-006", title: "Create a brand identity system", description: "Logo, color palette and type", assignees: ["AK", "JT"], status: "pending", priority: "low", dueDate: "2026-12-22", createdAt: "2026-12-04" },
]
