import { useState } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  NavLink,
  Outlet,
  Navigate,
  useOutletContext,
} from 'react-router-dom'
import { useTasks } from '@/hooks/useTasks'
import SummaryHeader from '@/components/SummaryHeader'
import AllTasksPage from '@/pages/AllTasksPage'
import CompletedTasksPage from '@/pages/CompletedTasksPage'

interface LayoutContext {
  onNewTask: () => void
  externalModal: { open: boolean; close: () => void }
}

function RootLayout() {
  const { allTasks } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)

  const ctx: LayoutContext = {
    onNewTask: () => setModalOpen(true),
    externalModal: { open: modalOpen, close: () => setModalOpen(false) },
  }

  return (
    <div className="min-h-screen bg-surface text-white">
      <SummaryHeader tasks={allTasks} onNewTask={ctx.onNewTask} />

      {/* Nav tabs */}
      <nav className="border-b border-surface-border bg-surface/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl gap-1 px-4">
          {[
            { to: '/', label: 'All Tasks', end: true },
            { to: '/completed', label: 'Completed', end: false },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-t after:bg-accent'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet context={ctx} />
      </main>
    </div>
  )
}

function AllTasksRoute() {
  const ctx = useOutletContext<LayoutContext>()
  return <AllTasksPage onNewTask={ctx.onNewTask} externalModal={ctx.externalModal} />
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <AllTasksRoute /> },
      { path: 'completed', element: <CompletedTasksPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
