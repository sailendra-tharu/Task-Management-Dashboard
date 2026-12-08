import { z } from "zod"

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required."),
  description: z.string().trim(),
  status: z.enum(["pending", "in-progress", "review", "completed"]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  dueDate: z.string().min(1, "Due date is required."),
  assignee: z.string().min(1, "Please select a teammate."),
})

export type CreateTaskValues = z.infer<typeof createTaskSchema>
