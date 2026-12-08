import { apiClient } from "@/lib/ApiClient"
import type { CreateTaskValues } from "@/schema/Task"
import type { ApiTask, Task } from "@/types/Task"

const apiBaseUrl = import.meta.env.VITE_TASKS_API_URL

export async function updateTask(task: Task, values: CreateTaskValues): Promise<Task> {
  if (!apiBaseUrl) {
    throw new Error("VITE_TASKS_API_URL is not configured.")
  }

  const updatedTask = await apiClient.patch<ApiTask>(
    `${apiBaseUrl}/tasks/${task.id}`,
    { ...values, createdAt: task.createdAt || undefined },
  )

  return {
    ...updatedTask,
    assignees: updatedTask.assignees ?? (updatedTask.assignee ? [updatedTask.assignee] : []),
    createdAt: updatedTask.createdAt ?? "",
  }
}
