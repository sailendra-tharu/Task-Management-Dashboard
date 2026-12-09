import { zodResolver } from "@hookform/resolvers/zod"
import { X } from "lucide-react"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"

import { ControlledField } from "@/components/features/ControlledField"
import { Button } from "@/components/ui/Button"
import { Spinner } from "@/components/ui/Spinner"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog"
import type { TaskPriority, TaskStatus } from "@/types/Task"
import type {
  Assignee,
  CreateTaskModalProps,
} from "@/types/Modal"
import {
  createTaskSchema,
  type CreateTaskValues,
} from "@/schema/Task"

export type { CreateTaskValues } from "@/schema/Task"

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In progress" },
  { value: "review", label: "Review" },
  { value: "completed", label: "Completed" },
]

const priorityOptions: { value: TaskPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
]

const defaultAssignees: Assignee[] = [
  { value: "alex-morgan", label: "Alex Morgan" },
  { value: "jamie-lee", label: "Jamie Lee" },
  { value: "sam-taylor", label: "Sam Taylor" },
]

export function CreateTaskModal({
  trigger,
  open,
  onOpenChange,
  assignees = defaultAssignees,
  mode = "create",
  task,
  onSubmit,
}: CreateTaskModalProps) {
  const [submitError, setSubmitError] = useState("")
  const form = useForm<CreateTaskValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      dueDate: "",
      assignee: "",
    },
  })

  const close = () => onOpenChange?.(false)

  useEffect(() => {
    if (!open) return

    form.reset(task ? {
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate,
      assignee: task.assignees[0] ?? "",
    } : {
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      dueDate: "",
      assignee: "",
    })
  }, [form, open, task])

  const submit = async (values: CreateTaskValues) => {
    setSubmitError("")
    try {
      await onSubmit?.(values)
      form.reset()
      close()
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Couldn't save your task. Check your connection and try again.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent
        showCloseButton={false}
        className="w-[calc(100%-2rem)] max-w-[640px] gap-0 rounded-2xl bg-white p-7 text-left shadow-xl sm:max-w-[640px]"
      >
        <DialogHeader className="relative mb-5 pr-10">
          <DialogTitle className="text-xl font-bold text-slate-950">
            {mode === "edit" ? "Edit task" : "Create task"}
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-slate-500">
            Fill in the details below.
          </DialogDescription>
          <DialogClose
            aria-label="Close create task form"
            className="absolute -right-1 -top-1 inline-flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <X className="size-4" />
          </DialogClose>
        </DialogHeader>

        <form className="space-y-4" onSubmit={form.handleSubmit(submit)} noValidate>
          <ControlledField
            control={form.control}
            name="title"
            label="Title"
            placeholder="Design the sign up page"
          />

          <ControlledField
            control={form.control}
            name="description"
            label="Description"
            placeholder="Add a short summary of the work"
            type="textarea"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ControlledField
              control={form.control}
              name="status"
              label="Status"
              type="select"
              options={statusOptions}
            />
            <ControlledField
              control={form.control}
              name="priority"
              label="Priority"
              type="select"
              options={priorityOptions}
            />
            <ControlledField
              control={form.control}
              name="dueDate"
              label="Due date"
              type="date"
            />
            <ControlledField
              control={form.control}
              name="assignee"
              label="Assigned user"
              placeholder="Select a teammate"
              type="select"
              options={assignees}
            />
          </div>

          {submitError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{submitError}</p>}

          <div className="flex justify-end gap-3 pt-1">
            <DialogClose render={<Button type="button" variant="outline" className="h-10 border-slate-200 px-5 text-slate-800" />}>
              Cancel
            </DialogClose>
            <Button type="submit" disabled={form.formState.isSubmitting} className="h-10 bg-violet-700 px-5 text-white hover:bg-violet-800">
              {form.formState.isSubmitting && <Spinner label="Saving task" className="size-3.5" />}
              {form.formState.isSubmitting
                ? mode === "edit" ? "Saving..." : "Creating..."
                : mode === "edit" ? "Save changes" : "Create task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

