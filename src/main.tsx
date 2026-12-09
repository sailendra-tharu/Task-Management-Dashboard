import './index.css'
import App from './App.tsx'
import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Spinner } from './components/ui/Spinner.tsx'
import { ErrorBoundary } from './components/errorboundary/ErrorBoundary.tsx'
import { ToastProvider } from './providers/ToastProvider.tsx'
import { QueryProvider } from './providers/QueryProvider.tsx'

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
        <ToastProvider>
          <QueryProvider>
            <App />
          </QueryProvider>
        </ToastProvider>
      </Suspense>
    </ErrorBoundary>
  </StrictMode>,
)
