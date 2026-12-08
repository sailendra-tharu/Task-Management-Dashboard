import { apiClient } from "@/lib/ApiClient"
import type { ApiTask, Task } from "@/types/Task"

const apiBaseUrl = import.meta.env.VITE_TASKS_API_URL

export async function getTasks(): Promise<Task[]> {
  if (!apiBaseUrl) {
    throw new Error("VITE_TASKS_API_URL is not configured.")
  }

  const tasks = await apiClient.get<ApiTask[]>(`${apiBaseUrl}/tasks`)
  return tasks.map((task) => ({
    ...task,
    assignees: task.assignees ?? (task.assignee ? [task.assignee] : []),
    createdAt: task.createdAt ?? "",
  }))
}
