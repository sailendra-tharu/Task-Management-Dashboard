import { Trash2 } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/Button"
import { Spinner } from "@/components/ui/Spinner"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/Dialog"
import type { DeleteTaskModalProps } from "@/types/Modal"

export function DeleteTaskModal({
  task,
  open,
  onOpenChange,
  onConfirm,
  isDeleting = false,
}: DeleteTaskModalProps) {
  const [deleteError, setDeleteError] = useState("")

  if (!task) return null

  const confirm = async () => {
    setDeleteError("")
    try {
      await onConfirm(task)
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Couldn't delete this task. Check your connection and try again.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-[calc(100%-2rem)] max-w-[548px] gap-0 rounded-3xl bg-white px-9 py-10 text-center shadow-xl sm:max-w-[548px]"
      >
        <div className="mx-auto mb-5 flex size-[70px] items-center justify-center rounded-full bg-red-50 text-red-600">
          <Trash2 className="size-8" strokeWidth={2.5} />
        </div>
        <DialogTitle className="text-2xl font-bold text-slate-950">Delete this task?</DialogTitle>
        <DialogDescription className="mx-auto mt-3 max-w-[450px] text-base leading-7 text-slate-500">
          Are you sure you want to delete this task?
          This action cannot be undone.
        </DialogDescription>

        {deleteError && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{deleteError}</p>}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DialogClose render={<Button type="button" variant="outline" className="h-[54px] border-slate-300 text-base text-slate-900" />}>
            Cancel
          </DialogClose>
          <Button type="button" disabled={isDeleting} onClick={confirm} className="h-[54px] bg-red-600 text-base text-white hover:bg-red-700">
            {isDeleting && <Spinner label="Deleting task" className="size-4" />}
            {isDeleting ? "Deleting..." : "Delete task"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
