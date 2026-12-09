
import { useCallback, useMemo } from "react"

import type { Task } from "@/types/Task"
import { createTaskColumns } from "@/page/Columns"
import { Header } from "@/components/features/Header"
import SelectField from "@/components/features/Select"
import DashboardTitle from "@/components/features/Title"
import { useTasks } from "@/hooks/dashboard/UseGetTasks"
import { CreateTaskModal } from "@/components/features/Modal"
import { SearchInput } from "@/components/features/SearchInput"
import { DataTable, TaskTableSkeleton } from "@/page/DataTable"
import { DeleteTaskModal } from "@/components/features/DeleteModal"
import StatCard, { StatCardSkeleton } from "@/components/features/CardStatus"
import { EmptyTaskState } from "@/components/features/EmptyTaskState"
import { getTaskStats } from "@/constant/TaskStats"
import { getApiErrorMessage } from "@/lib/ApiClient"
import { useTaskActions } from "@/hooks/dashboard/useTaskActions"
import { useTaskFilters } from "@/hooks/dashboard/useTaskFilters"

function Dashboard() {
  const { data: taskList = [], isLoading: isLoadingTasks, isError: hasTasksError, error: tasksError } = useTasks()
  const { search, setSearch, status, priority, sort, debouncedSearch, filteredTasks, filterControls, hasActiveFilters, clearFilters } = useTaskFilters(taskList)
  const {
    isTaskModalOpen, setIsTaskModalOpen, taskBeingEdited, setTaskBeingEdited, taskToDelete, setTaskToDelete,
    openCreateTaskModal, openEditTaskModal, saveTask, deleteTask, isDeleting,
  } = useTaskActions()
  const openDeleteModal = useCallback((task: Task) => setTaskToDelete(task), [setTaskToDelete])

  const taskColumns = useMemo(
    () => createTaskColumns(openEditTaskModal, openDeleteModal),
    [openDeleteModal, openEditTaskModal],
  )

  const taskStats = useMemo(() => getTaskStats(taskList), [taskList])
  return (
    <main className="min-h-screen pt-[70px]">
      <Header />
      <div className="px-6">
        <DashboardTitle onAddTask={openCreateTaskModal} />

        <section
          aria-label="Task statistics"
          aria-busy={isLoadingTasks}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {isLoadingTasks
            ? Array.from({ length: 4 }, (_, index) => <StatCardSkeleton key={index} />)
            : taskStats.map((stat) => <StatCard key={stat.title} {...stat} />)}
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
            {filterControls.map((control) => (
              <SelectField key={control.ariaLabel} {...control} />
            ))}
          </div>

        </section>

        <section aria-label="Tasks" className="pb-8">
          {isLoadingTasks ? (
            <TaskTableSkeleton />
          ) : hasTasksError ? (
            <p role="alert" className="rounded-2xl bg-red-50 p-8 text-center text-red-600">{getApiErrorMessage(tasksError, "load tasks")}</p>
          ) : filteredTasks.length === 0 ? (
            <EmptyTaskState hasActiveFilters={hasActiveFilters} onClearFilters={clearFilters} onCreateTask={openCreateTaskModal} />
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
          isDeleting={isDeleting}
        />
      </div>
    </main>
  )
}

export default Dashboard
