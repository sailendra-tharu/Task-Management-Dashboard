
import { useCallback, useMemo, useState } from "react"
import { Header } from "@/components/features/Header"
import { useDebounce } from "@/components/features/Debounce"
import StatCard from "@/components/features/CardStatus"
import DashboardTitle from "@/components/features/Title"
import { SearchInput } from "@/components/features/SearchInput"
import SelectField from "@/components/features/Select"
import { CreateTaskModal } from "@/components/features/Modal"
import { DeleteTaskModal } from "@/components/features/DeleteModal"
import { Toast, type ToastMessage } from "@/components/features/Toast"
import { useCreateTask } from "@/hooks/dashboard/UseCreateTask"
import { useDeleteTask } from "@/hooks/dashboard/UseDeleteTask"
import { useTasks } from "@/hooks/dashboard/UseGetTasks"
import { useUpdateTask } from "@/hooks/dashboard/UseUpdateTask"
import { DataTable } from "@/page/DataTable"
import { createTaskColumns } from "@/page/Columns"
import { Spinner } from "@/components/ui/Spinner"
import type { Task } from "@/types/Task"
import type { CreateTaskValues } from "@/schema/Task"
import {
  priorityOptions,
  priorityRank,
  sortOptions,
  statusOptions,
} from "@/constant/TaskFilters"
import { CheckCircle2, CircleDashed, Clock3, ListTodo } from "lucide-react"

function Dashboard() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [sort, setSort] = useState("due-date")
  const [priority, setPriority] = useState("all")
  const debouncedSearch = useDebounce(search, 400)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [taskBeingEdited, setTaskBeingEdited] = useState<Task | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const { data: taskList = [], isLoading: isLoadingTasks, isError: hasTasksError } = useTasks()
  const createTaskMutation = useCreateTask()
  const deleteTaskMutation = useDeleteTask()
  const updateTaskMutation = useUpdateTask()

  const filteredTasks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return taskList
      .filter((task) => !query || task.title.toLowerCase().includes(query))
      .filter((task) => status === "all" || task.status === status)
      .filter((task) => priority === "all" || task.priority === priority)
      .toSorted((firstTask, secondTask) => {
        if (sort === "priority") {
          return priorityRank[secondTask.priority] - priorityRank[firstTask.priority]
        }

        if (sort === "created-date") {
          return secondTask.createdAt.localeCompare(firstTask.createdAt)
        }

        if (sort === "title") {
          return firstTask.title.localeCompare(secondTask.title)
        }

        return firstTask.dueDate.localeCompare(secondTask.dueDate)
      })
  }, [debouncedSearch, priority, sort, status, taskList])

  const openCreateTaskModal = () => {
    setTaskBeingEdited(null)
    setIsTaskModalOpen(true)
  }

  const openEditTaskModal = (task: Task) => {
    setTaskBeingEdited(task)
    setIsTaskModalOpen(true)
  }

  const openDeleteModal = (task: Task) => setTaskToDelete(task)

  const dismissToast = useCallback(() => setToast(null), [])

  const showToast = (message: string, variant: ToastMessage["variant"]) => {
    setToast({ id: Date.now(), message, variant })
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
    } catch {
      showToast("Couldn't save the task. Please try again.", "error")
      throw new Error("Task save failed.")
    }
  }

  const deleteTask = async (task: Task) => {
    try {
      await deleteTaskMutation.mutateAsync(task.id)
      setTaskToDelete(null)
      showToast("Task deleted successfully.", "error")
    } catch {
      showToast("Couldn't delete the task. Please try again.", "error")
      throw new Error("Task deletion failed.")
    }
  }

  const taskColumns = useMemo(
    () => createTaskColumns(openEditTaskModal, openDeleteModal),
    [],
  )

  const taskStats = [
    {
      title: "Total Tasks",
      value: taskList.length,
      icon: ListTodo,
      iconColor: "text-violet-600",
      iconBg: "bg-violet-100",
    },
    {
      title: "In Progress",
      value: taskList.filter((task) => task.status === "in-progress").length,
      icon: CircleDashed,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
    },
    {
      title: "Completed",
      value: taskList.filter((task) => task.status === "completed").length,
      icon: CheckCircle2,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-100",
    },
    {
      title: "In review",
      value: taskList.filter((task) => task.status === "review").length,
      icon: Clock3,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-100",
    },
  ]

  return (
    <main className="min-h-screen pt-[70px]">
      <Toast toast={toast} onDismiss={dismissToast} />
      <Header />
      <div className="px-6">
        <DashboardTitle onAddTask={openCreateTaskModal} />
        <section
          aria-label="Task statistics"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {taskStats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>
        <section
          aria-label="Search tasks"
          data-search-query={debouncedSearch}
          data-status-filter={status}
          data-priority-filter={priority}
          data-sort={sort}
          className="mt-4 mb-8 flex flex-col gap-4 rounded-2xl bg-white/80 px-5 py-5 shadow-sm lg:flex-row lg:items-center lg:justify-between lg:px-8"
        >
          <div className="min-w-0 flex-1">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search tasks by title"
              className="h-[54px] rounded-xl border-slate-300 bg-white px-4 text-base shadow-none focus:border-violet-400 focus:ring-violet-100"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <SelectField
              ariaLabel="Filter by status"
              options={statusOptions}
              value={status}
              onChange={setStatus}
              className="w-[175px]"
            />
            <SelectField
              ariaLabel="Filter by priority"
              options={priorityOptions}
              value={priority}
              onChange={setPriority}
              className="w-[185px]"
            />
            <SelectField
              ariaLabel="Sort tasks"
              options={sortOptions}
              value={sort}
              onChange={setSort}
              className="w-[200px]"
            />
          </div>
        </section>

        <section aria-label="Tasks" className="pb-8">
          {isLoadingTasks ? (
            <div className="flex items-center justify-center gap-3 rounded-2xl bg-white p-8 text-dashboard-muted">
              <Spinner label="Loading tasks" className="text-violet-600" />
              <span>Loading tasks…</span>
            </div>
          ) : hasTasksError ? (
            <p role="alert" className="rounded-2xl bg-red-50 p-8 text-center text-red-600">Could not load tasks. Make sure the API is running on port 3001.</p>
          ) : (
            <DataTable
              columns={taskColumns}
              data={filteredTasks}
              getRowClassName={(task) => task.selected ? "bg-violet-50 hover:bg-violet-50" : ""}
            />
          )}
        </section>
        <CreateTaskModal
          open={isTaskModalOpen}
          mode={taskBeingEdited ? "edit" : "create"}
          task={taskBeingEdited}
          onSubmit={saveTask}
          onOpenChange={(open) => {
            setIsTaskModalOpen(open)
            if (!open) setTaskBeingEdited(null)
          }}
        />
        <DeleteTaskModal
          key={taskToDelete?.id ?? "no-task"}
          task={taskToDelete}
          open={taskToDelete !== null}
          onOpenChange={(open) => !open && setTaskToDelete(null)}
          onConfirm={deleteTask}
          isDeleting={deleteTaskMutation.isPending}
        />
      </div>
    </main>
  )
}

export default Dashboard
