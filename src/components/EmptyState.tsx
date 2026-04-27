interface EmptyStateProps {
  message?: string
  onAddTask?: () => void
}

export default function EmptyState({
  message = 'No tasks yet',
  onAddTask,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* Illustration */}
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-surface-border bg-surface-card">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          className="text-zinc-600"
        >
          <rect x="8" y="6" width="24" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 14h12M14 20h12M14 26h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="29" cy="29" r="7" fill="#0f0f0f" stroke="currentColor" strokeWidth="1.5" />
          <path d="M29 26v3.5l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-zinc-200">{message}</h3>
      <p className="mb-6 text-sm text-zinc-500">
        Stay on top of your work by adding tasks
      </p>

      {onAddTask && (
        <button
          onClick={onAddTask}
          className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Add your first task
        </button>
      )}
    </div>
  )
}
