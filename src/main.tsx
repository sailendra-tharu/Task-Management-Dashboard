import './index.css'
import App from './App.tsx'
import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Spinner } from './components/ui/Spinner.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ErrorBoundary } from './components/errorboundary/ErrorBoundary.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <Suspense
        fallback={(
          <main className="flex min-h-screen items-center justify-center gap-3">
            <Spinner label="Loading application" className="size-6 text-violet-600" />
          </main>
        )}
      >
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </Suspense>
    </ErrorBoundary>
  </StrictMode>,
)
