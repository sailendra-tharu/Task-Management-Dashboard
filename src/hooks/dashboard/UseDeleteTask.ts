import { tasksQueryKey } from "@/key/TaskQueryKey"
import { deleteTask } from "@/api/dashboard/DeleteTask"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useDeleteTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tasksQueryKey }),
  })
}
