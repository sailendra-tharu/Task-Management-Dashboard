import { useCallback, useMemo, useState, type ReactNode } from "react"

import { Toast, type ToastMessage } from "@/components/features/Toast"
import { ToastContext } from "@/context/ToastContext"

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const showToast = useCallback((message: string, variant: ToastMessage["variant"]) => {
    setToast({ id: Date.now(), message, variant })
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])
  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast toast={toast} onDismiss={dismissToast} />
    </ToastContext.Provider>
  )
}
