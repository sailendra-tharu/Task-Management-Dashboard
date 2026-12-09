import { useEffect } from "react"
import { AlertCircle, CheckCircle2, X } from "lucide-react"

export type ToastMessage = {
  id: number
  message: string
  variant: "success" | "error"
}

type ToastProps = {
  toast: ToastMessage | null
  onDismiss: () => void
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return

    const timeout = window.setTimeout(onDismiss, 4000)
    return () => window.clearTimeout(timeout)
  }, [onDismiss, toast])

  if (!toast) return null

  const isSuccess = toast.variant === "success"
  const Icon = isSuccess ? CheckCircle2 : AlertCircle

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className={`fixed right-4 top-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm items-center gap-3 rounded-xl border p-4 text-left shadow-lg sm:right-6 sm:top-6 ${
        isSuccess
          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
          : "border-red-200 bg-red-50 text-red-900"
      }`}
    >
      <Icon className={`size-5 shrink-0 ${isSuccess ? "text-emerald-600" : "text-red-600"}`} />
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="rounded-md p-1 text-current/70 hover:bg-black/5 hover:text-current"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}
