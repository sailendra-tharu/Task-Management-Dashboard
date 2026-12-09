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
import { Skeleton } from "@/components/ui/Skeleton"
import { Button } from "@/components/ui/Button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import type { Task } from "@/types/Task"
import type { CreateTaskValues } from "@/schema/Task"
import {
  priorityOptions,
  priorityRank,
  sortOptions,
  statusOptions,
} from "@/constant/TaskFilters"
import { CheckCircle2, CircleDashed, Clock3, ListTodo } from "lucide-react"
import { motion } from "framer-motion"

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

  const {
    data: taskList = [],
    isLoading: isLoadingTasks,
    isError: hasTasksError,
    isFetching: isFetchingTasks,
    refetch: refetchTasks,
  } = useTasks()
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
    } catch (error) {
      const message = error instanceof Error ? error.message : "Couldn't save the task. Please try again."
      showToast(message, "error")
      throw new Error("Task save failed.", { cause: error })
    }
  }

  const deleteTask = async (task: Task) => {
    try {
      await deleteTaskMutation.mutateAsync(task.id)
      setTaskToDelete(null)
      showToast("Task deleted successfully.", "success")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Couldn't delete the task. Please try again."
      showToast(message, "error")
      throw new Error("Task deletion failed.", { cause: error })
    }
  }

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark")
  }

  const showNotifications = () => {
    showToast("You're all caught up — no new notifications.", "success")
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
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen pt-[70px]"
    >
      <Toast toast={toast} onDismiss={dismissToast} />
      <Header
        onThemeToggle={toggleTheme}
        onNotificationsClick={showNotifications}
      />
      <div className="px-6">
        <DashboardTitle onAddTask={openCreateTaskModal} />
        <section
          aria-label="Task statistics"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {isLoadingTasks ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`stat-skeleton-${index}`}
                aria-hidden="true"
                className="rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-none"
              >
                <div className="flex items-start justify-between">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-11 w-11 rounded-xl" />
                </div>
                <Skeleton className="mt-4 h-9 w-16" />
              </div>
            ))
          ) : (
            taskStats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <StatCard {...stat} />
              </motion.div>
            ))
          )}
        </section>
        <motion.section
          aria-label="Search tasks"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.18 }}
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
        </motion.section>

        <motion.section
          aria-label="Tasks"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.26 }}
          className="pb-8"
        >
          {isLoadingTasks ? (
            <div
              role="status"
              aria-label="Loading tasks"
              className="overflow-hidden rounded-2xl border border-dashboard-border bg-white shadow-sm"
            >
              <span className="sr-only">Loading tasks…</span>
              <Table className="text-left">
                <TableHeader className="bg-header-surface/70 [&_tr]:bg-header-surface/70">
                  <TableRow>
                    {["Title", "Description", "Status", "Priority", "Assignee", "Due date", "Actions"].map((column) => (
                      <TableHead
                        key={column}
                        className="h-14 px-5 text-sm font-semibold text-dashboard-muted"
                      >
                        {column}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from({ length: 5 }).map((_, rowIndex) => (
                    <TableRow key={`task-skeleton-${rowIndex}`} className="border-dashboard-border">
                      <TableCell className="px-5 py-4"><Skeleton className="h-4 w-32" /></TableCell>
                      <TableCell className="px-5 py-4"><Skeleton className="h-4 w-44" /></TableCell>
                      <TableCell className="px-5 py-4"><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                      <TableCell className="px-5 py-4"><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                      <TableCell className="px-5 py-4"><Skeleton className="h-8 w-16" /></TableCell>
                      <TableCell className="px-5 py-4"><Skeleton className="h-4 w-28" /></TableCell>
                      <TableCell className="px-5 py-4"><Skeleton className="h-8 w-16" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex items-center justify-between border-t border-dashboard-border px-5 py-4">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-8 w-48" />
              </div>
            </div>
          ) : hasTasksError ? (
            <div role="alert" className="flex flex-col items-center gap-4 rounded-2xl bg-red-50 p-8 text-center text-red-700">
              <p>Could not load tasks. Make sure the API is running and configured.</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void refetchTasks()}
                disabled={isFetchingTasks}
                className="border-red-200 bg-white text-red-700 hover:bg-red-100"
              >
                {isFetchingTasks ? "Retrying..." : "Retry"}
              </Button>
            </div>
          ) : (
            <DataTable
              columns={taskColumns}
              data={filteredTasks}
              emptyTitle={taskList.length === 0 ? "No tasks yet" : "No matching tasks"}
              emptyDescription={taskList.length === 0 ? "Create your first task to get started." : "Try changing your search or filters."}
              onCreate={taskList.length === 0 ? openCreateTaskModal : undefined}
              getRowClassName={(task) => task.selected ? "bg-violet-50 hover:bg-violet-50" : ""}
            />
          )}
        </motion.section>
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
    </motion.main>
  )
}

export default Dashboard
