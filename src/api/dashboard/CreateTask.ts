import { apiClient } from "@/lib/ApiClient"
import type { CreateTaskValues } from "@/schema/Task"
import type { ApiTask, Task } from "@/types/Task"

const apiBaseUrl = import.meta.env.VITE_TASKS_API_URL

export async function createTask(values: CreateTaskValues): Promise<Task> {
  if (!apiBaseUrl) {
    throw new Error("VITE_TASKS_API_URL is not configured.")
  }

  const task = await apiClient.post<ApiTask>(
    `${apiBaseUrl}/tasks`,
    { ...values, createdAt: new Date().toISOString() },
  )
  return {
    ...task,
    assignees: task.assignees ?? (task.assignee ? [task.assignee] : []),
    createdAt: task.createdAt ?? "",
  }
}
