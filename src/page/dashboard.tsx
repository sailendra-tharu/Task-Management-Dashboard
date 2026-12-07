
import { useMemo, useState } from "react"
import { Header } from "@/components/features/header"
import { useDebounce } from "@/components/features/debounce"
import StatCard from "@/components/features/cardStatus"
import DashboardTitle from "@/components/features/title"
import { SearchInput } from "@/components/features/searchInput"
import SelectField from "@/components/features/select"
import { DataTable } from "@/page/data-table"
import { taskColumns } from "@/page/columns"
import { tasks } from "@/page/data"
import {
  priorityOptions,
  priorityRank,
  sortOptions,
  statusOptions,
} from "@/config/task-filters"
import { CheckCircle2, CircleDashed, Clock3, ListTodo } from "lucide-react"

function Dashboard() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [priority, setPriority] = useState("all")
  const [sort, setSort] = useState("due-date")
  const debouncedSearch = useDebounce(search, 400)

  const filteredTasks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return tasks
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
  }, [debouncedSearch, priority, sort, status])

  return (
    <main className="min-h-screen pt-[70px]">
      <Header />
      <div className="px-6">
        <DashboardTitle />
        <section
          aria-label="Task statistics"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <StatCard
            title="Total Tasks"
            value={24}
            icon={ListTodo}
            iconColor="text-violet-600"
            iconBg="bg-violet-100"
          />
          <StatCard
            title="In Progress"
            value={8}
            icon={CircleDashed}
            iconColor="text-blue-600"
            iconBg="bg-blue-100"
          />
          <StatCard
            title="Completed"
            value={12}
            icon={CheckCircle2}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-100"
          />
          <StatCard
            title="In review"
            value={4}
            icon={Clock3}
            iconColor="text-amber-600"
            iconBg="bg-amber-100"
          />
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
          <DataTable
            columns={taskColumns}
            data={filteredTasks}
            getRowClassName={(task) => task.selected ? "bg-violet-50 hover:bg-violet-50" : ""}
          />
        </section>
      </div>
    </main>
  )
}

export default Dashboard
