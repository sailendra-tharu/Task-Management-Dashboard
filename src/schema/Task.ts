import { z } from "zod"

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(120, "Title must be 120 characters or fewer."),
  description: z.string().trim().min(1, "Description is required.").max(1000, "Description must be 1000 characters or fewer."),
  status: z.enum(["pending", "in-progress", "review", "completed"]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  dueDate: z.string()
    .min(1, "Due date is required.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid due date.")
    .refine((value) => {
      const [year, month, day] = value.split("-").map(Number)
      const date = new Date(year, month - 1, day)
      return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    }, "Enter a valid calendar date."),
  assignee: z.string().min(1, "Please select a teammate."),
})

export type CreateTaskValues = z.infer<typeof createTaskSchema>
