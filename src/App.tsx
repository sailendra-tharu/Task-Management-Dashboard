import { lazy } from "react"

const Dashboard = lazy(() => import("./page/Dashboard"))

function App() {
  return (
    <main className="min-h-screen">
      <Dashboard />
    </main>
  )
}

export default App
