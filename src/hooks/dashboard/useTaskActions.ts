import { useState } from "react"

import { getApiErrorMessage } from "@/lib/ApiClient"
import { useToast } from "@/hooks/useToast"
import { useCreateTask } from "@/hooks/dashboard/UseCreateTask"
import { useDeleteTask } from "@/hooks/dashboard/UseDeleteTask"
import { useUpdateTask } from "@/hooks/dashboard/UseUpdateTask"
import type { CreateTaskValues } from "@/schema/Task"
import type { Task } from "@/types/Task"

export function useTaskActions() {
  const { showToast } = useToast()
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [taskBeingEdited, setTaskBeingEdited] = useState<Task | null>(null)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const createTaskMutation = useCreateTask()
  const updateTaskMutation = useUpdateTask()
  const deleteTaskMutation = useDeleteTask()

  const openCreateTaskModal = () => {
    setTaskBeingEdited(null)
    setIsTaskModalOpen(true)
  }

  const openEditTaskModal = (task: Task) => {
    setTaskBeingEdited(task)
    setIsTaskModalOpen(true)
  }

  const saveTask = async (values: CreateTaskValues) => {
    try {
      if (taskBeingEdited) {
        await updateTaskMutation.mutateAsync({ task: taskBeingEdited, values })
        showToast("Task updated successfully.", "success")
      } else {
        await createTaskMutation.mutateAsync(values)
        showToast("Task created successfully.", "success")
      }
    } catch (error) {
      const message = getApiErrorMessage(error, "save this task")
      showToast(message, "error")
      throw new Error(message, { cause: error })
    }
  }

  const deleteTask = async (task: Task) => {
    try {
      await deleteTaskMutation.mutateAsync(task.id)
      setTaskToDelete(null)
      showToast("Task deleted successfully.", "success")
    } catch (error) {
      const message = getApiErrorMessage(error, "delete this task")
      showToast(message, "error")
      throw new Error(message, { cause: error })
    }
  }

  return {
    isTaskModalOpen, setIsTaskModalOpen, taskBeingEdited, setTaskBeingEdited, taskToDelete, setTaskToDelete,
    openCreateTaskModal, openEditTaskModal, saveTask, deleteTask,
    isDeleting: deleteTaskMutation.isPending,
  }
}
