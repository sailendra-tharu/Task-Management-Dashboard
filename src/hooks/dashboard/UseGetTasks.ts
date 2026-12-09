import { useQuery } from "@tanstack/react-query"
import { getTasks } from "@/api/dashboard/GetTasks"
import { tasksQueryKey } from "@/key/TaskQueryKey"

export function useTasks() {
  return useQuery({
    queryKey: tasksQueryKey,
    queryFn: getTasks,
    meta: { showErrorToast: false },
  })
}
