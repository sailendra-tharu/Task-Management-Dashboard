import { CheckCircle2, CircleDashed, Clock3, ListTodo } from "lucide-react"

import type { StatCardProps } from "@/types/Components"
import type { Task, TaskStatus } from "@/types/Task"

type StatusCard = Omit<StatCardProps, "value"> & {
  status?: TaskStatus
}

const taskStatCards: StatusCard[] = [
  {
    title: "Total Tasks",
    icon: ListTodo,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
  },
  {
    title: "In Progress",
    status: "in-progress",
    icon: CircleDashed,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    title: "Completed",
    status: "completed",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
  },
  {
    title: "In review",
    status: "review",
    icon: Clock3,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
  },
]

export function getTaskStats(tasks: Task[]): StatCardProps[] {
  const statusCounts = tasks.reduce<Record<TaskStatus, number>>(
    (counts, task) => {
      counts[task.status] += 1
      return counts
    },
    { pending: 0, "in-progress": 0, review: 0, completed: 0 },
  )

  return taskStatCards.map(({ status, ...card }) => ({
    ...card,
    value: status ? statusCounts[status] : tasks.length,
  }))
}
