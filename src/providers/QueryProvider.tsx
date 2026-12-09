import { QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState, type ReactNode } from "react"

import { getApiErrorMessage } from "@/lib/ApiClient"
import { useToast } from "@/hooks/useToast"

export function QueryProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast()
  const [queryClient] = useState(() => new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.meta?.showErrorToast !== false) {
          showToast(getApiErrorMessage(error, "load data"), "error")
        }
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 30000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
      mutations: { retry: 0 },
    },
  }))

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
