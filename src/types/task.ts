export type TaskStatus = "pending" | "in-progress" | "review" | "completed"

export type TaskPriority = "low" | "medium" | "high" | "urgent"

export type Task = {
  id: string
  title: string
  description: string
  assignees: string[]
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  createdAt: string
  selected?: boolean
}
