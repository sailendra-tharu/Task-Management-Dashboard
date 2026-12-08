import { useMutation, useQueryClient } from "@tanstack/react-query"

import { updateTask } from "@/api/dashboard/UpdateTask"
import { tasksQueryKey } from "@/key/TaskQueryKey"
import type { CreateTaskValues } from "@/schema/Task"
import type { Task } from "@/types/Task"

export function useUpdateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ task, values }: { task: Task; values: CreateTaskValues }) => updateTask(task, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tasksQueryKey }),
  })
}
