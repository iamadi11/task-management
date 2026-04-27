import type { Task } from '@/types'

interface SummaryHeaderProps {
  tasks: Task[]
  onNewTask: () => void
}

interface StatChipProps {
  label: string
  count: number
  dotClass: string
}

function StatChip({ label, count, dotClass }: StatChipProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-surface-border bg-surface-card px-3 py-1.5">
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      <span className="text-xs font-medium text-zinc-400">{label}</span>
      <span className="text-xs font-bold text-white">{count}</span>
    </div>
  )
}

export default function SummaryHeader({ tasks, onNewTask }: SummaryHeaderProps) {
  const pending = tasks.filter(t => t.status === 'Pending').length
  const inProgress = tasks.filter(t => t.status === 'In Progress').length
  const completed = tasks.filter(t => t.status === 'Completed').length

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 4a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V4z"
                stroke="white"
                strokeWidth="1.5"
              />
              <path
                d="M5 8l2 2 4-4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-base font-bold tracking-tight text-white">TaskFlow</span>
        </div>

        {/* Stats */}
        <div className="hidden items-center gap-2 sm:flex">
          <StatChip label="Pending" count={pending} dotClass="bg-amber-400" />
          <StatChip label="In Progress" count={inProgress} dotClass="bg-blue-400" />
          <StatChip label="Completed" count={completed} dotClass="bg-green-400" />
        </div>

        {/* CTA */}
        <button
          onClick={onNewTask}
          className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="hidden sm:inline">New Task</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* Mobile stats row */}
      <div className="flex items-center gap-2 overflow-x-auto px-4 pb-3 sm:hidden">
        <StatChip label="Pending" count={pending} dotClass="bg-amber-400" />
        <StatChip label="In Progress" count={inProgress} dotClass="bg-blue-400" />
        <StatChip label="Completed" count={completed} dotClass="bg-green-400" />
      </div>
    </header>
  )
}
