import { tasksQueryKey } from "@/key/TaskQueryKey"
import { createTask } from "@/api/dashboard/CreateTask"
import { useMutation, useQueryClient } from "@tanstack/react-query"


export function useCreateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tasksQueryKey }),
  })
}
