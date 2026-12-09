import { ClipboardList, FilterX, Plus } from "lucide-react"

import { Button } from "@/components/ui/Button"

type EmptyTaskStateProps = {
  hasActiveFilters: boolean
  onClearFilters: () => void
  onCreateTask: () => void
}

export function EmptyTaskState({ hasActiveFilters, onClearFilters, onCreateTask }: EmptyTaskStateProps) {
  const title = hasActiveFilters ? "No matching tasks" : "No tasks yet"
  const description = hasActiveFilters
    ? "Try changing your search or filters to find tasks."
    : "Create your first task to start tracking work."

  return (
    <div className="rounded-2xl border border-dashed border-dashboard-border bg-white px-6 py-14 text-center shadow-sm">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-violet-100 text-violet-700">
        <ClipboardList aria-hidden="true" className="size-6" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-dashboard-title">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-dashboard-muted">{description}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {hasActiveFilters ? (
          <Button type="button" variant="outline" onClick={onClearFilters}>
            <FilterX aria-hidden="true" />
            Clear filters
          </Button>
        ) : null}
        <Button type="button" onClick={onCreateTask}>
          <Plus aria-hidden="true" />
          Create task
        </Button>
      </div>
    </div>
  )
}
