import { apiClient } from "@/lib/ApiClient"

const apiBaseUrl = import.meta.env.VITE_TASKS_API_URL

export function deleteTask(taskId: string): Promise<void> {
  if (!apiBaseUrl) {
    throw new Error("VITE_TASKS_API_URL is not configured.")
  }

  return apiClient.delete(`${apiBaseUrl}/tasks/${taskId}`)
}
