import type { ReactElement } from "react"

import type { CreateTaskValues } from "@/schema/Task"
import type { Task } from "@/types/Task"

export interface Assignee {
  value: string
  label: string
}

export interface CreateTaskModalProps {
  trigger?: ReactElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  assignees?: Assignee[]
  mode?: "create" | "edit"
  task?: Task | null
  onSubmit?: (values: CreateTaskValues) => void | Promise<void>
}

export interface DeleteTaskModalProps {
  task: Task | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (task: Task) => void | Promise<void>
  isDeleting?: boolean
}
