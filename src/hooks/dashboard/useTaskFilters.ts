import { useMemo, useState } from "react"

import { priorityOptions, priorityRank, sortOptions, statusOptions } from "@/constant/TaskFilters"
import { useDebounce } from "@/components/features/Debounce"
import type { Task } from "@/types/Task"

export function useTaskFilters(taskList: Task[]) {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [priority, setPriority] = useState("all")
  const [sort, setSort] = useState("due-date")
  const debouncedSearch = useDebounce(search, 400)

  const filteredTasks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return taskList
      .filter((task) => !query || task.title.toLowerCase().includes(query))
      .filter((task) => status === "all" || task.status === status)
      .filter((task) => priority === "all" || task.priority === priority)
      .toSorted((firstTask, secondTask) => {
        if (sort === "priority") return priorityRank[secondTask.priority] - priorityRank[firstTask.priority]
        if (sort === "created-date") return secondTask.createdAt.localeCompare(firstTask.createdAt)
        if (sort === "title") return firstTask.title.localeCompare(secondTask.title)
        return firstTask.dueDate.localeCompare(secondTask.dueDate)
      })
  }, [debouncedSearch, priority, sort, status, taskList])

  const clearFilters = () => {
    setSearch("")
    setStatus("all")
    setPriority("all")
    setSort("due-date")
  }

  const hasActiveFilters = Boolean(search) || status !== "all" || priority !== "all" || sort !== "due-date"
  const filterControls = [
    { ariaLabel: "Filter by status", options: statusOptions, value: status, onChange: setStatus, className: "w-[175px]" },
    { ariaLabel: "Filter by priority", options: priorityOptions, value: priority, onChange: setPriority, className: "w-[185px]" },
    { ariaLabel: "Sort tasks", options: sortOptions, value: sort, onChange: setSort, className: "w-[200px]" },
  ]

  return { search, setSearch, status, priority, sort, debouncedSearch, filteredTasks, filterControls, hasActiveFilters, clearFilters }
}
