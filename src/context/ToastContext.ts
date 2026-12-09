import { createContext } from "react"

import type { ToastMessage } from "@/components/features/Toast"

export type ToastContextValue = {
  showToast: (message: string, variant: ToastMessage["variant"]) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
